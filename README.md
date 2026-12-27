# Smart Bug Explainer: Error to Plain English, Honest Limits

An Express sketch toward a bug teaching tool for junior developers and students. The plan promises separate stack trace and source code areas, a plain English beginner explanation, and the fixed code as a red and green visual diff. The committed code takes one error message, asks for an explanation and fix, and prints the reply in a grey box.

Write-up with honest limits: https://muhammadrauf.com/smart-bug-explainer-stack-trace-explained/

## Honest scope first

This is an educational sketch. Read this before pasting anything real.

- One error text area only. No source code field, language, framework, version, or expected behaviour context, so the suggested fix is guessed without seeing the failing code.
- No secret scan. The plan requires a regex warning if pasted text looks like an API key. The code has no scan, warning, redaction, or disclosure before text goes to a model provider. Strip keys, tokens, and connection strings yourself.
- One bare prompt with no beginner level instruction, no system message, and no required meaning, cause, fix, verify sections. No uncertainty handling when the trace cannot settle the cause.
- No diff rendering. Reply inserted as raw HTML with line breaks, code formatting lost, no red green classes, no copy button. Error responses unchecked.
- Route unauthenticated with no rate limit, validation, timeout, or cost ceiling. Empty or huge input still bills a call, pasted text unfenced in the prompt. Older hardcoded model.
- Test asserts true and checks nothing else.

## Installation

```bash
git clone https://github.com/muhammadrauf786/Smart-Bug-Explainer.git
cd Smart-Bug-Explainer
npm install
# Create a .env file with your OPENAI_API_KEY, then:
npm start
```

## Usage

Start the server, open the page, paste a harmless error message with secrets removed, and read the explanation. Test any suggested fix against your own code before trusting it, and keep the route behind limits you control.

## Testing

Syntax checks were run on both JavaScript files on 27 December 2026 and passed. The existing test was run and passed, but it only asserts true. No server, browser, or model call was run. This README is based on a static trace of the committed source.

## Build order

1. Dual input: stack trace plus source code.
2. Local secret scan with warning and redaction.
3. Beginner system prompt with fixed sections.
4. Structured reply and real diff rendering, safe text.
5. Follow up questions, history, copy button.
6. Rate limiting, authentication, timeouts, real tests.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Every explanation claim needs a real error example behind it.

## License

MIT, see [LICENSE](LICENSE).
