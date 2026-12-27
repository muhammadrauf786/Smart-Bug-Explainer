# Security Policy

Supported version: v0.1.0, the initial public release.

Known limits: one error box instead of dual stack trace and source input, no secret scan warning or redaction despite the plan requirement, no disclosure before pasted text goes to a model provider, one bare prompt with no beginner structure or uncertainty handling, no diff rendering, reply inserted as raw HTML, error responses unchecked, route unauthenticated with no rate limit validation timeout or cost ceiling, empty input bills a call, pasted text unfenced, older hardcoded model, test asserts true only. Do not paste secrets and do not expose it publicly on your own key until scan and limits exist.

Report vulnerabilities through the repository issue tracker without sensitive details, or contact the maintainer through his public profile.
