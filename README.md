# Diminish

> Big gaps first. Small gaps last. Nothing left out of place.

```
diminish/
├── web/index.html        landing page and visualizer (HTML, CSS, JS)
├── server/server.ts      TypeScript server and waitlist API
├── python/shell_sort.py  implementation with randomized tests
├── java/ShellSort.java   implementation with randomized tests
├── package.json
└── README.md
```

## Run
Requires Node 22.18+, Python 3, JDK 17+.

```bash
npm start                     # open http://localhost:3000
python3 python/shell_sort.py
java java/ShellSort.java
```

## Method
- A ratio of about 2.2 works well in practice (Gonnet & Baeza-Yates, 1991).
- The visualizer also offers Ciura's (2001) empirical gaps and Shell's (1959) halving.
- Shell sort is in place and unstable. Cost depends on the gap sequence; halving is O(n²) in the worst case.

## References
Ciura, M. (2001). Best increments for the average case of Shellsort. In R. Freivalds (Ed.), *Fundamentals of computation theory* (pp. 106–117). Springer. https://doi.org/10.1007/3-540-44669-9_12

Gonnet, G. H., & Baeza-Yates, R. (1991). *Handbook of algorithms and data structures: In Pascal and C* (2nd ed.). Addison-Wesley.

Shell, D. L. (1959). A high-speed sorting procedure. *Communications of the ACM, 2*(7), 30–32. https://doi.org/10.1145/368370.368387
