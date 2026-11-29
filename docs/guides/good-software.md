# Good Software

Every good piece of software must do three things. This holds for any language, framework, architecture or infra

| Goal    | It must be                      | Check it with                                             |
| ------- | ------------------------------- | --------------------------------------------------------- |
| Correct | Right, not wrong                | UAT, tests, conformance tests, formal verification        |
| Fast    | Quick, not slow                 | Performance tests, profiling                              |
| Secure  | Hard to break into or to breach | Penetration tests (pentests), security reviews and audits |

## Correct

The software does what it should, every time

- User acceptance testing (UAT): real users try it and confirm it does the job
- Tests: unit, integration and end-to-end tests catch mistakes early
- Conformance tests: check the software follows a spec or standard
- Formal verification: prove in math that the code follows its rules. [Bend](https://bend-lang.com) is one way: you write laws, and the compiler checks the proofs

## Fast

The software responds quickly and uses little CPU, memory and network

- Performance tests: measure speed and load before users feel it
- Profiling: find the slow parts of the code, then fix those first

## Secure

The software is hard to break, and data stays safe

- Pentests: experts try to break in the way an attacker would
- Security reviews and audits: check the code, the config and the dependencies for holes

## Links

- [Bend](https://bend-lang.com): official site
- [Bend GitHub](https://github.com/bendlang/bend): source code
