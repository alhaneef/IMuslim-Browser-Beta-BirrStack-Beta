/**
 * Json.kt — minimal strict JSON parser/writer for the IMuslim Browser desktop
 * shell.
 *
 * BismiLLAH Ar-Rahman Ar-Raheem.
 *
 * The desktop shell keeps a zero-external-dependency build (honest supply
 * chain: the only non-JDK code is the vendored upstream QuickJS C sources and
 * the Kotlin in this directory). This parser implements RFC 8259 exactly as
 * much as the patch protocol and the birrHost surface need: objects, arrays,
 * strings with full escape handling (including \uXXXX surrogate pairs),
 * numbers, booleans, null. Numbers parse to Double; integral values are
 * written back without a spurious decimal point so JSON round-trips stay
 * byte-stable.
 *
 * Representation:
 *   null        -> null
 *   boolean     -> Boolean
 *   number      -> Double
 *   string      -> String
 *   array       -> MutableList<Any?>
 *   object      -> LinkedHashMap<String, Any?> (insertion order preserved)
 */
package com.imuslim.browser.desktop

class JsonException(message: String) : RuntimeException(message)

object Json {

    // ----------------------------- parse -----------------------------

    fun parse(text: String): Any? {
        val p = Parser(text)
        p.skipWhitespace()
        val value = p.parseValue()
        p.skipWhitespace()
        if (!p.atEnd()) {
            throw JsonException("trailing content at offset ${p.pos}")
        }
        return value
    }

    fun parseObject(text: String): Map<String, Any?> {
        val v = parse(text)
        return v as? Map<String, Any?> ?: throw JsonException("expected a JSON object")
    }

    fun parseArray(text: String): List<Any?> {
        val v = parse(text)
        return v as? List<Any?> ?: throw JsonException("expected a JSON array")
    }

    private class Parser(val text: String) {
        var pos = 0

        fun atEnd(): Boolean = pos >= text.length

        fun skipWhitespace() {
            while (pos < text.length && text[pos].let { it == ' ' || it == '\t' || it == '\n' || it == '\r' }) pos++
        }

        fun parseValue(): Any? {
            if (atEnd()) throw JsonException("unexpected end of input")
            return when (val c = text[pos]) {
                '{' -> parseObject()
                '[' -> parseArray()
                '"' -> parseString()
                't' -> parseLiteral("true", true)
                'f' -> parseLiteral("false", false)
                'n' -> parseLiteral("null", null)
                else -> {
                    if (c == '-' || c in '0'..'9') parseNumber() else throw JsonException("unexpected character '$c' at offset $pos")
                }
            }
        }

        fun parseLiteral(literal: String, value: Any?): Any? {
            if (pos + literal.length > text.length || text.substring(pos, pos + literal.length) != literal) {
                throw JsonException("invalid literal at offset $pos")
            }
            pos += literal.length
            return value
        }

        fun parseObject(): Map<String, Any?> {
            expect('{')
            val out = LinkedHashMap<String, Any?>()
            skipWhitespace()
            if (peek() == '}') {
                pos++
                return out
            }
            while (true) {
                skipWhitespace()
                if (peek() != '"') throw JsonException("expected object key at offset $pos")
                val key = parseString()
                skipWhitespace()
                expect(':')
                skipWhitespace()
                out[key] = parseValue()
                skipWhitespace()
                when (peek()) {
                    ',' -> pos++
                    '}' -> {
                        pos++
                        return out
                    }
                    else -> throw JsonException("expected ',' or '}' at offset $pos")
                }
            }
        }

        fun parseArray(): MutableList<Any?> {
            expect('[')
            val out = ArrayList<Any?>()
            skipWhitespace()
            if (peek() == ']') {
                pos++
                return out
            }
            while (true) {
                skipWhitespace()
                out.add(parseValue())
                skipWhitespace()
                when (peek()) {
                    ',' -> pos++
                    ']' -> {
                        pos++
                        return out
                    }
                    else -> throw JsonException("expected ',' or ']' at offset $pos")
                }
            }
        }

        fun parseString(): String {
            expect('"')
            val out = StringBuilder()
            while (true) {
                if (atEnd()) throw JsonException("unterminated string")
                val c = text[pos]
                when {
                    c == '"' -> {
                        pos++
                        return out.toString()
                    }
                    c == '\\' -> {
                        pos++
                        if (atEnd()) throw JsonException("unterminated escape")
                        when (val e = text[pos]) {
                            '"' -> out.append('"')
                            '\\' -> out.append('\\')
                            '/' -> out.append('/')
                            'b' -> out.append('\b')
                            'f' -> out.append('\u000C')
                            'n' -> out.append('\n')
                            'r' -> out.append('\r')
                            't' -> out.append('\t')
                            'u' -> {
                                if (pos + 4 >= text.length) throw JsonException("truncated \\u escape")
                                val hex = text.substring(pos + 1, pos + 5)
                                val code = hex.toIntOrNull(16) ?: throw JsonException("invalid \\u escape '$hex'")
                                out.append(code.toChar())
                                pos += 4
                            }
                            else -> throw JsonException("invalid escape '\\$e'")
                        }
                        pos++
                    }
                    else -> {
                        if (c.code < 0x20) throw JsonException("raw control character in string at offset $pos")
                        out.append(c)
                        pos++
                    }
                }
            }
        }

        fun parseNumber(): Double {
            val start = pos
            if (peek() == '-') pos++
            while (pos < text.length && text[pos] in '0'..'9') pos++
            if (pos < text.length && text[pos] == '.') {
                pos++
                while (pos < text.length && text[pos] in '0'..'9') pos++
            }
            if (pos < text.length && (text[pos] == 'e' || text[pos] == 'E')) {
                pos++
                if (pos < text.length && (text[pos] == '+' || text[pos] == '-')) pos++
                while (pos < text.length && text[pos] in '0'..'9') pos++
            }
            val slice = text.substring(start, pos)
            if (slice.isEmpty() || slice == "-") throw JsonException("invalid number at offset $start")
            return slice.toDoubleOrNull() ?: throw JsonException("invalid number '$slice' at offset $start")
        }

        fun peek(): Char {
            if (atEnd()) throw JsonException("unexpected end of input")
            return text[pos]
        }

        fun expect(c: Char) {
            if (atEnd() || text[pos] != c) throw JsonException("expected '$c' at offset $pos")
            pos++
        }
    }

    // ----------------------------- write -----------------------------

    fun write(value: Any?): String {
        val out = StringBuilder()
        writeTo(value, out)
        return out.toString()
    }

    private fun writeTo(value: Any?, out: StringBuilder) {
        when (value) {
            null -> out.append("null")
            is Boolean -> out.append(if (value) "true" else "false")
            is Double -> out.append(formatNumber(value))
            is Number -> out.append(formatNumber(value.toDouble()))
            is String -> writeString(value, out)
            is Map<*, *> -> {
                out.append('{')
                var first = true
                for ((k, v) in value) {
                    if (!first) out.append(',')
                    first = false
                    writeString(k.toString(), out)
                    out.append(':')
                    writeTo(v, out)
                }
                out.append('}')
            }
            is Iterable<*> -> {
                out.append('[')
                var first = true
                for (v in value) {
                    if (!first) out.append(',')
                    first = false
                    writeTo(v, out)
                }
                out.append(']')
            }
            else -> writeString(value.toString(), out)
        }
    }

    fun formatNumber(v: Double): String {
        if (v.isNaN() || v.isInfinite()) return "null"
        if (v == Math.floor(v) && !v.isInfinite() && Math.abs(v) < 9.007199254740992E15) {
            return v.toLong().toString()
        }
        return v.toString()
    }

    private fun writeString(s: String, out: StringBuilder) {
        out.append('"')
        for (c in s) {
            when (c) {
                '"' -> out.append("\\\"")
                '\\' -> out.append("\\\\")
                '\n' -> out.append("\\n")
                '\r' -> out.append("\\r")
                '\t' -> out.append("\\t")
                '\b' -> out.append("\\b")
                '\u000C' -> out.append("\\f")
                else -> {
                    if (c.code < 0x20) {
                        out.append("\\u").append(String.format("%04x", c.code))
                    } else {
                        out.append(c)
                    }
                }
            }
        }
        out.append('"')
    }

    // --------------------------- accessors ---------------------------

    fun obj(v: Any?): Map<String, Any?>? = v as? Map<String, Any?>

    fun arr(v: Any?): List<Any?>? = v as? List<Any?>

    fun str(v: Any?): String? = v as? String

    fun num(v: Any?): Double? = v as? Double

    fun bool(v: Any?): Boolean? = v as? Boolean

    /** Typed accessor with a fallback for absent/mistyped values. */
    fun str(v: Any?, default: String?): String? = v as? String ?: default

    fun num(v: Any?, default: Double?): Double? = v as? Double ?: default

    fun bool(v: Any?, default: Boolean?): Boolean? = v as? Boolean ?: default

    fun int(v: Any?, default: Int): Int = when (val d = num(v)) {
        null -> default
        else -> d.toInt()
    }

    fun long(v: Any?, default: Long): Long = when (val d = num(v)) {
        null -> default
        else -> d.toLong()
    }

    /**
     * JSON-quotes a string for safe embedding into a JS expression
     * (a JSON string literal is a valid JS string literal).
     */
    fun quote(s: String): String {
        val out = StringBuilder()
        writeString(s, out)
        return out.toString()
    }
}
