# Corner Shop: merge queue timing

A small example shop with a simulated payment provider. No real money moves.

This copy exists to time how long ten pull requests take to get through a merge queue. One of them is written to fail only in combination with another. `test/provider-sandbox.test.js` is a fixed two-minute wait that stands in for the slow tests of a real project.
