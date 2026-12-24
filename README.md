\# CIN and LLPIN checker



A take-home project for FileSure. Paste CINs or LLPINs, one per line, and see which are valid and exactly which part is wrong. Common typos get a suggested fix, and the results can be filtered and downloaded as a CSV for Excel.



\*\*Live page:\*\* https://sarvesh-raam.github.io/cin-checker/



\## Run it



You need Node.js (tested with v24). There is nothing to install.



```

npm start    # preview at http://localhost:8000

npm test     # runs the tests in tests/

```



Open the page through a server, as above. Opening `index.html` straight from disk shows "This page couldn't load", because browsers don't load the page's scripts from a file. Any static host works, with no build step.



\## Where things are



\- \[`docs/test-cases.md`](docs/test-cases.md): the 22 rules the checker follows, and 88 test cases with their expected results. Every behaviour traces back to a numbered rule.

\- \[`docs/cin-format.md`](docs/cin-format.md): the research behind the rules, with sources. Each claim is marked confirmed, conflicting or unverified.

\- \[`docs/style.md`](docs/style.md): how the page matches filesure.in's look.

\- `src/checker.js` holds the checking logic, with no page code. `src/results.js` holds the words shown for each result and the CSV. `src/app.js` draws the page.



\## Why plain JavaScript and no backend



A CIN check only reads the number's format, so all of it can run in the browser. \*\*The numbers never leave the browser:\*\* nothing is sent to a server or stored. With no framework, build step or dependencies, the page runs on any static host, and the code can be read from top to bottom.



\## FileSure's header and footer



I left them out on purpose. The page is meant to sit inside filesure.in, which would add its own. The one footer line only says that this is a take-home project, not an official FileSure page.



\## Known limits



\- \*\*"Valid format" only means the format is right.\*\* It doesn't confirm that the company exists or that this is still its CIN. MCA's master data is the place to check that.

\- \*\*"COMPANIES ACT-2013" in capitals counts as a number.\*\* ACT-2013 looks exactly like a real LLPIN, so a line with a CIN and "COMPANIES ACT-2013" is reported as having two numbers. Written as "Companies Act-2013", it's ignored.



\## How it was built



Built with Claude Code.



