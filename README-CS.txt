CS INTERVIEW PLAYBOOK  /  PART 2 OF 6
B.Tech CSE  |  India campus and internship practice  |  C++17 + SQL
========================================================================

FAST INDEX   Use Ctrl+F for a code. Start with the first two in each topic.

D01-D10   DSA            Pairs, windows, binary search, prefixes, stacks,
                         lists, trees, heaps, BFS with a queue, DP
O01-O07   OS             Processes, deadlocks, queues, races, paging, CPU
B01-B07   DBMS           ACID, indexes, isolation, normal forms, keys, locks
N01-N06   CN             HTTPS, TCP, UDP, handshake, status, DNS, CORS
P01-P06   OOP            Pillars, dispatch, ownership, design, slicing
Q01-Q08   SQL            Joins, ranks, grouping, NULLs, windows, duplicates
S01-S09   System design  Uploads, retries, capacity, cache, latency, scaling
CPP-LAB   C++17          Ten templates in one file with assertion tests
SQL-LAB   SQLite         One fixture, eight queries and expected results
SOURCES   Research       Public accounts and technical references

IF THE INTERVIEW IS TOMORROW
  10 min   Solve D02 and D04 aloud. Prove the invariant before coding.
  10 min   Explain O02, B03, N01 and P02 without looking at the diagrams.
  10 min   Write Q01 and Q03 from scratch. Check the rows in SQL-LAB.
  10 min   Draw S01 and simulate S02 with a lost response.
   5 min   Tell one real CertiVault story. Keep the evidence open.

Read the Q first and cover the answer. Give a direct answer, one reason,
one example and one limitation. Then practise both follow-ups.
[Reported: URL] = paraphrase of a public candidate account. Only the main
prompt is attributed. [Likely] = original drill. Priorities are study advice.
2027 watch items are forecasts for the next year, not confirmed questions.

CertiVault is the deployed project you described. All debugging stories are
practice cases. Replace them with your own evidence before speaking in the
past tense. The SQL tables and C++ designs are exercises. CertiVault uses
MongoDB and Node.js. Do not claim you migrated it or ran these tests there.

========================================================================
D  /  DSA PATTERNS IN C++
========================================================================

--- FAQ ---

D01  Q: Find two different positions summing to a target in a sorted array.
[Likely]
Why they ask: Justify discarding candidates.
Answer outline:
  - Start at both ends.
  - If the sum is small, no partner can rescue the left value.
  - If large, discard the right value.
  - Each move shrinks the search, O(n) time and O(1) space.

Cross-questions:
  > [Likely] Unsorted input? Use a complement map for expected O(n).
  > [Likely] Duplicates? Compare indices, so two equal values can pair.
Linked project/block: Parallel DSA lane / C++ appendix / D01
My project: ____

D02  Q: Find the longest substring without repeats.
[Likely]
Why they ask: Maintain a window invariant.
Answer outline:
  - Track the last index of each byte.
  - Move left past a duplicate inside the window.
  - Never move left backwards.
  - Update length after repair, O(n) time and fixed byte storage.

  DRAW IT
    Index     0  1  2  3
    Bytes     a  b  b  a
    r = 1    [a  b]          best = 2
    r = 2           [b]      left jumps to 2
    r = 3           [b  a]   old a is outside, left stays 2

Cross-questions:
  > [Likely] Why does abba break naive code? The final a is outside the window, so left
    stays at 2.
  > [Likely] Hinglish or emoji? Decode first and define whether to count code points or
    grapheme clusters.
Linked project/block: Parallel DSA lane / C++ appendix / D02
My project: ____

--- MOST IMPORTANT ---

D03  Q: Find the first element at least x.
[Likely]
Why they ask: Handle boundaries and duplicates.
Answer outline:
  - Use the half-open range [l,r).
  - Values before l are too small.
  - Keep m as a candidate by setting r=m on success.
  - Return n if absent, O(log n) time and O(1) space.

  DRAW IT
    a = [1, 3, 3, 8]    x = 3
    [0,4) -> mid 2 passes -> [0,2)
    [0,2) -> mid 1 passes -> [0,1)
    [0,1) -> mid 0 fails  -> [1,1)  return 1

Cross-questions:
  > [Likely] Why l=m+1? A failed midpoint is excluded and progress is guaranteed.
  > [Likely] Search on answers? Binary search a monotone feasibility test, such as
    fitting jobs into a fixed number of batches.
Linked project/block: Parallel DSA lane / C++ appendix / D03
My project: ____

D04  Q: Count subarrays summing to k with negative values.
[Likely]
Why they ask: Choose an invariant when shrinking fails.
Answer outline:
  - Let P be the current prefix sum.
  - Count earlier prefixes equal to P-k.
  - Seed the empty prefix once and query before inserting P.
  - Expected O(n) time and O(n) space.

  DRAW IT
    prefix      0   1   0   1
    array         1  -1   1        k = 1
    last prefix 1 needs earlier 0 -> two intervals end here

Cross-questions:
  > [Likely] Why seed zero? It counts intervals beginning at index zero.
  > [Likely] Why query first? For k=0 the current prefix would count an empty interval.
Linked project/block: Parallel DSA lane / C++ appendix / D04
My project: ____

D05  Q: Find each element’s next strictly greater neighbour to its right.
[Likely]
Why they ask: Reason about amortised cost.
Answer outline:
  - Store unresolved indices on a stack.
  - Keep their values non-increasing.
  - Pop smaller entries when a larger value arrives.
  - Each index enters and leaves at most once, O(n) time and space.

Cross-questions:
  > [Likely] Equal values? Keep both pending for a strictly greater value.
  > [Likely] When use a deque? A sliding maximum also needs expired indices removed from
    the front.
Linked project/block: Parallel DSA lane / C++ appendix / D05
My project: ____

--- IMPORTANT ---

D06  Q: Reverse a linked list in place.
[Likely]
Why they ask: Protect references during mutation.
Answer outline:
  - Maintain a reversed prefix and untouched suffix.
  - Save the next pointer before rewiring.
  - Point the current node back and advance both pointers.
  - Return the new head, O(n) time and O(1) extra space.

  DRAW IT
    Before   prev <- A    B -> C -> null     head = B
    Save     after = C
    Rewire   prev <- A <- B    C -> null
    Advance               ^    ^
                         prev  head

Cross-questions:
  > [Likely] Input might cycle? Detect a meeting with slow and fast pointers before
    reversal.
  > [Likely] Why avoid recursion? A long chain can exhaust the call stack.
Linked project/block: Parallel DSA lane / C++ appendix / D06
My project: ____

D07  Q: Compute binary tree height.
[Likely]
Why they ask: Define the recursive contract.
Answer outline:
  - Count nodes on the longest root-to-leaf path.
  - Return zero for null.
  - Add one to the larger child height.
  - Visit n nodes with O(h) stack space.

Cross-questions:
  > [Likely] Height in edges? A single node has zero edges, so adjust the base case.
  > [Likely] Very skewed tree? Use iterative traversal to avoid deep recursion.
Linked project/block: Parallel DSA lane / C++ appendix / D07
My project: ____

D08  Q: Return the kth largest item from a stream.
[Likely]
Why they ask: Maintain only the necessary candidates.
Answer outline:
  - Keep a min-heap of at most k elements.
  - Insert each item then evict the smallest if oversized.
  - The root is the smallest retained winner.
  - Time O(n log(k+1)), space O(k).

Cross-questions:
  > [Likely] Why min-heap? It exposes the candidate to evict.
  > [Likely] Distinct ranks? Deduplicate explicitly and account for memory.
Linked project/block: Parallel DSA lane / C++ appendix / D08
My project: ____

D09  Q: Find shortest distances in an unweighted graph.
[Likely]
Why they ask: Know when a FIFO queue is correct.
Answer outline:
  - Seed the source at distance zero.
  - Mark vertices when enqueued.
  - FIFO explores one distance layer at a time.
  - Use O(V+E) time and O(V) extra space for adjacency lists.

  DRAW IT
           A --> C
          /      ^
         S       |
          \      |
           B ----+
    Layers 0: S    1: A,B    2: C (enqueue once)

Cross-questions:
  > [Likely] Weighted edges? Use Dijkstra for nonnegative weights, or 0-1 BFS for
    weights zero and one.
  > [Likely] Recover a path? Store each parent on first discovery and reverse the chain.
Linked project/block: Parallel DSA lane / C++ appendix / D09
My project: ____

D10  Q: Maximise a sum without taking adjacent elements.
[Likely]
Why they ask: Derive a recurrence before compressing memory.
Answer outline:
  - Let dp[i] be the best sum from the first i items.
  - Skip the last or take it plus dp[i-2].
  - Start with zero when taking nothing is allowed.
  - Keep two prior values, O(n) time and O(1) space.

  DRAW IT
    values     2  7  9  3  1
    best       2  7 11 11 12
    At 9: skip = 7, take = 2+9. At 1: take = 11+1.

Cross-questions:
  > [Likely] All negative? Return zero only if an empty choice is legal.
  > [Likely] Return chosen positions? Save decisions and backtrack from the final state.
Linked project/block: Parallel DSA lane / C++ appendix / D10
My project: ____

STORY DRILL  /  hypothetical
A substring solution returns 3 on abba. Trace left after each character. Compare
overwriting left with taking max, then test empty, repeated and unique bytes.
2027 watch [Likely] - Practise reviewing generated code for an invariant violation in a
tiny counterexample.

========================================================================
O  /  OPERATING SYSTEMS
========================================================================

--- FAQ ---

O01  Q: How do processes and threads differ?
[Likely]
Why they ask: Choose an isolation boundary.
Answer outline:
  - A process has a virtual address space.
  - Threads in it share heap and globals.
  - Each thread has registers and a stack.
  - Separate workers isolate crashes at an IPC and memory cost.

  DRAW IT
    Process A                        Process B
    [heap shared by T1 and T2]       [separate heap]
    [T1 stack] [T2 stack]   <-IPC->  [worker stack]

Cross-questions:
  > [Likely] Is async a thread? No, tasks can yield on one event loop.
  > [Likely] OCR blocks requests? Profile CPU time and move heavy work to bounded
    workers.
Linked project/block: CertiVault OCR workers / OS lane
My project: ____

O02  Q: How can you prevent deadlock?
[Reported: https://www.geeksforgeeks.org/interview-experiences/makemytrip-interview-experience-for-internsde-on-campus-2022/]
Why they ask: Reason about resource ownership.
Answer outline:
  - Name exclusive use, hold-and-wait, no forced release and circular wait.
  - Draw the wait cycle.
  - Require a global lock order to break cycles.
  - Minimise lock scope and release on every exit.

  DRAW IT
    T1 holds A -> waits for B held by T2
     ^                                 |
     +--- waits for A <----------------+
    Fix: both acquire A then B. Nobody can hold B while waiting for A.

Cross-questions:
  > [Likely] Starvation? A task can wait indefinitely while others progress.
  > [Likely] Timeout enough? It limits waiting but retries can repeat the cycle.
Linked project/block: CertiVault OCR workers / OS lane
My project: ____

--- MOST IMPORTANT ---

O03  Q: How would you implement a bounded producer-consumer queue?
[Reported: https://leetcode.com/discuss/post/4683236/Park%2B-or-Intern-%2B-SDE-1-or-Gurugram-or-New-Grad-%282024%29-or-Off-Campus/]
Why they ask: Coordinate capacity and correctness.
Answer outline:
  - Protect the buffer with a mutex.
  - Producers wait while full and consumers while empty.
  - Recheck predicates after waking.
  - Release the lock before expensive work and notify the opposite side.

  DRAW IT
    Producer -> [job][job][free] -> Consumer
                 full: wait for space
                 empty: wait for an item

Cross-questions:
  > [Likely] Why a loop? Wakeups can be spurious or another thread can win.
  > [Likely] Semaphore vs mutex? A semaphore counts permits while a mutex has an owner.
Linked project/block: CertiVault OCR workers / OS lane
My project: ____

O04  Q: Why can two increments lose an update?
[Likely]
Why they ask: Identify non-atomic work.
Answer outline:
  - Both workers read the same counter.
  - Each computes the same next value.
  - One write overwrites the other.
  - Use an atomic increment or a transaction protecting the invariant.

Cross-questions:
  > [Likely] Distributed processes? Use the shared store’s atomic operation.
  > [Likely] Single event loop safe? An await can interleave two read-modify-write
    sequences.
Linked project/block: CertiVault OCR workers / OS lane
My project: ____

O05  Q: What happens on a page fault?
[Likely]
Why they ask: Separate memory pressure from CPU work.
Answer outline:
  - A virtual page access traps to the OS.
  - The OS checks whether access is valid.
  - It may map a fresh page or load data from storage.
  - Valid accesses resume after mapping.

Cross-questions:
  > [Likely] TLB miss? The translation may already exist in the page table.
  > [Likely] Thrashing? Frequent page replacement leaves little useful execution time.
Linked project/block: CertiVault OCR workers / OS lane
My project: ____

--- IMPORTANT ---

O06  Q: Why does context switching affect throughput?
[Likely]
Why they ask: Explain CPU scheduling trade-offs.
Answer outline:
  - Save registers and scheduling state.
  - Pick another runnable task.
  - Restore its execution context.
  - Excessive switches and cold caches waste CPU time.

Cross-questions:
  > [Likely] Round robin quantum too short? Responsiveness can improve while overhead
    rises.
  > [Likely] Why extra I/O workers? They can overlap waits until another resource
    saturates.
Linked project/block: CertiVault OCR workers / OS lane
My project: ____

O07  Q: How would you diagnose rising worker memory?
[Likely]
Why they ask: Separate leaks from workload growth.
Answer outline:
  - Plot memory against queue depth and input size.
  - Replay a bounded set of identical jobs.
  - Compare retained allocations after completion.
  - Cap concurrency and verify memory stabilises after cleanup.

Cross-questions:
  > [Likely] Is high RSS proof? Allocators may retain freed pages.
  > [Likely] What regression test? Repeat a fixed batch and compare post-batch memory
    trends.
Linked project/block: CertiVault OCR workers / OS lane
My project: ____

STORY DRILL  /  hypothetical
Upload latency climbs during OCR. Compare CPU load, queue wait and event-loop delay.
Replay with bounded workers and compare p95 and throughput at identical load.
2027 watch [Likely] - Explain how CPU and memory limits change worker concurrency inside
containers.

========================================================================
B  /  DBMS
========================================================================

--- FAQ ---

B01  Q: What does ACID protect in a document approval?
[Likely]
Why they ask: Translate guarantees into business invariants.
Answer outline:
  - Atomicity commits the status and audit entry together.
  - Consistency preserves declared constraints.
  - Isolation limits concurrent interference according to the chosen level.
  - Durability preserves acknowledged commits under configured guarantees.

  DRAW IT
    BEGIN -> set status -> append audit -> COMMIT
                  |              |
                  +-- failure ---+--> ROLLBACK both writes

Cross-questions:
  > [Likely] Does a transaction include S3? A normal database transaction cannot roll
    back a separate S3 call.
  > [Likely] How prevent double approval? Atomically update only a pending record and
    inspect the affected count.
Linked project/block: CertiVault metadata / DBMS lane
My project: ____

B02  Q: Why index tenant, status and timestamp together?
[Likely]
Why they ask: Connect a query to storage.
Answer outline:
  - Start from the real filter and sort.
  - Put equalities before the ordered time range for this query.
  - A B-tree can scan matching entries in order.
  - Compare the execution plan and write overhead before keeping it.

Cross-questions:
  > [Likely] Low selectivity? A scan can be cheaper if most rows match.
  > [Likely] Time alone? A different leading key may be better for global time queries.
Linked project/block: CertiVault metadata / DBMS lane
My project: ____

--- MOST IMPORTANT ---

B03  Q: What can change between two reads in a transaction?
[Likely]
Why they ask: Reason about isolation levels.
Answer outline:
  - A dirty read sees uncommitted data.
  - A non-repeatable read sees a changed row.
  - A phantom changes the matching row set.
  - PostgreSQL Read Committed takes a fresh snapshot per statement for ordinary selects.

  DRAW IT
    PostgreSQL READ COMMITTED, plain SELECT
    T1: read pending ----------------------> read approved
    T2:              update -> commit
    The two reads ran in one transaction but used different snapshots.

Cross-questions:
  > [Likely] Repeatable Read in PostgreSQL? A fixed snapshot also prevents phantom reads
    but write skew remains possible.
  > [Likely] Serializable conflict? Retry the entire transaction with fresh reads and
    bounded attempts.
Linked project/block: CertiVault metadata / DBMS lane
My project: ____

B04  Q: Explain 1NF, 2NF and 3NF with enrolments.
[Likely]
Why they ask: Prevent update anomalies.
Answer outline:
  - Use one row per student-course pair with atomic fields.
  - Remove student name because it depends on only part of that key.
  - Move department name behind department ID to remove a transitive dependency.
  - Join the relations for display.

  DRAW IT
    Before: (student, course) -> student_name, grade
    After:  student -> student_name
            (student, course) -> grade

Cross-questions:
  > [Likely] BCNF? Every determinant of a nontrivial functional dependency must be a
    superkey.
  > [Likely] Denormalise when? For a measured read bottleneck with a refresh strategy.
Linked project/block: CertiVault metadata / DBMS lane
My project: ____

B05  Q: How do candidate, primary, foreign and unique keys differ?
[Likely]
Why they ask: Model identity and relationships.
Answer outline:
  - A candidate key is a minimal unique identifier.
  - Choose one candidate as primary.
  - A foreign key references an eligible unique key.
  - A unique constraint can enforce another business identifier.

Cross-questions:
  > [Likely] Can a foreign key repeat? Yes, many documents can share one owner.
  > [Likely] Nullable unique values? NULL handling varies by engine and constraint
    settings.
Linked project/block: CertiVault metadata / DBMS lane
My project: ____

--- IMPORTANT ---

B06  Q: Why MongoDB for CertiVault and when would you choose SQL?
[Likely]
Why they ask: Defend a design without claiming benchmarks.
Answer outline:
  - Describe the actual document access pattern.
  - Embed bounded data read together.
  - Consider relational constraints for many linked entities and reporting.
  - Compare representative queries before proposing migration.

Cross-questions:
  > [Likely] Can MongoDB do transactions? Yes, check deployment requirements and
    transaction cost.
  > [Likely] Unbounded event list? Store events separately with document and time
    indexes.
Linked project/block: CertiVault metadata / DBMS lane
My project: ____

B07  Q: How do optimistic and pessimistic locking differ?
[Likely]
Why they ask: Choose a conflict strategy.
Answer outline:
  - Optimistic updates compare a version in the write predicate.
  - A zero-row result signals a conflict.
  - Pessimistic reads can lock the target until commit.
  - Prefer short transactions and measure contention.

Cross-questions:
  > [Likely] Human review? Never keep a database lock open while waiting for a person.
  > [Likely] Conflict UX? Show the latest version and require a new decision.
Linked project/block: CertiVault metadata / DBMS lane
My project: ____

STORY DRILL  /  hypothetical
Two reviewers accept one case. Replay concurrent updates, check affected rows, add a
pending-state predicate and verify exactly one accepted transition and audit record.
2027 watch [Likely] - Practise explaining consistency across a database, object store
and background queue.

========================================================================
N  /  COMPUTER NETWORKS
========================================================================

--- FAQ ---

N01  Q: What happens when you open an HTTPS URL?
[Likely]
Why they ask: Connect browser, network and application.
Answer outline:
  - Check local caches and resolve the hostname if needed.
  - For a new HTTP/2 connection establish TCP then TLS.
  - Verify the certificate and send the HTTP request.
  - The server authenticates as needed and returns a status plus content.

  DRAW IT
    Browser -> DNS -> server address
    Browser <-> TCP <-> TLS <-> HTTP request/response
                connect   secure   exchange data
    Typical new HTTP/2 connection, with no cached address.

Cross-questions:
  > [Likely] HTTP/3? It uses QUIC over UDP with integrated TLS.
  > [Likely] Existing connection? Reuse can avoid fresh DNS and handshake work.
Linked project/block: CertiVault React and Express / CN lane
My project: ____

N02  Q: When would you choose TCP over UDP?
[Likely]
Why they ask: Match guarantees to the application.
Answer outline:
  - TCP delivers an ordered byte stream.
  - It retransmits losses and manages flow and congestion.
  - UDP preserves datagrams without guaranteed delivery or order.
  - File transfer needs integrity while live audio may tolerate late-packet loss.

Cross-questions:
  > [Likely] Does TCP preserve messages? No, frame them at the application layer.
  > [Likely] Does UDP mean insecure? Encryption and authentication can run above UDP.
Linked project/block: CertiVault React and Express / CN lane
My project: ____

--- MOST IMPORTANT ---

N03  Q: Explain the TCP three-way handshake.
[Likely]
Why they ask: Understand connection state.
Answer outline:
  - Client sends SYN with a sequence number.
  - Server replies SYN-ACK with its own sequence number.
  - Client acknowledges the server number.
  - Both sides now have initial sequence information.

  DRAW IT
    Client                         Server
       | ------ SYN x ------------> |
       | <----- SYN y, ACK x+1 ---- |
       | ------ ACK y+1 ----------> |

Cross-questions:
  > [Likely] Does it encrypt? TLS handles encryption for HTTPS.
  > [Likely] Flow vs congestion control? One protects receiver capacity and the other
    responds to network conditions.
Linked project/block: CertiVault React and Express / CN lane
My project: ____

N04  Q: Which HTTP statuses fit an asynchronous upload?
[Likely]
Why they ask: Make an API contract explicit.
Answer outline:
  - Use 202 when accepted for later processing.
  - Return a job identifier and status URL.
  - Use 401 for missing or invalid credentials and 403 for denied permission.
  - Use 409 for conflicting operation state.

Cross-questions:
  > [Likely] 429 vs 503? Rate limiting versus temporary service unavailability.
  > [Likely] Timeout after POST? Query status or retry with the original operation key.
Linked project/block: CertiVault React and Express / CN lane
My project: ____

N05  Q: How do DNS caches affect a deployment?
[Likely]
Why they ask: Debug partial reachability.
Answer outline:
  - A resolver finds records for the host.
  - Cached answers can live until their TTL expires.
  - Different clients may reach different addresses during rollout.
  - Compare DNS answers and keep old endpoints healthy during transition.

Cross-questions:
  > [Likely] A vs AAAA? IPv4 versus IPv6 addresses.
  > [Likely] DNS succeeds but login fails? Inspect TLS, HTTP status and application logs
    next.
Linked project/block: CertiVault React and Express / CN lane
My project: ____

--- IMPORTANT ---

N06  Q: Why does a browser block an API that works in a CLI?
[Likely]
Why they ask: Separate CORS from authentication.
Answer outline:
  - An origin includes scheme, host and port.
  - Browsers enforce cross-origin access rules.
  - Inspect any OPTIONS preflight and the actual response.
  - Allow only intended origins, methods and headers.

Cross-questions:
  > [Likely] Are credentials allowed with wildcard origin? Credentialed browser reads
    require an explicit permitted origin.
  > [Likely] Does CORS protect a private API? Server-side authentication and
    authorisation remain essential.
Linked project/block: CertiVault React and Express / CN lane
My project: ____

STORY DRILL  /  hypothetical
An upload works locally but fails in the browser. Inspect preflight, proxy status and
server logs. Correct the failing layer, then repeat with allowed and denied origins.
2027 watch [Likely] - Trace streaming responses through a proxy, including buffering,
deadlines and cancellation.

========================================================================
P  /  OBJECT-ORIENTED PROGRAMMING
========================================================================

--- FAQ ---

P01  Q: Explain the four OOP pillars using a verifier.
[Likely]
Why they ask: Turn definitions into design.
Answer outline:
  - Encapsulate state transitions in a review object.
  - Abstract provider details behind verify().
  - Use public inheritance only for a genuine substitutable type.
  - Use polymorphism to run OCR or test providers via one contract.

Cross-questions:
  > [Likely] What remains hidden? Provider configuration and parsing internals.
  > [Likely] What should be visible? Inputs, result schema and failure semantics.
Linked project/block: C++ OOP lane / hypothetical CertiVault verifier design
My project: ____

P02  Q: Overloading vs overriding in C++?
[Likely]
Why they ask: Explain dispatch precisely.
Answer outline:
  - Overloads share a name with different parameter lists.
  - Overload selection uses static types.
  - An override implements a base virtual member with a compatible signature.
  - Calls through base references can dispatch to the derived implementation.

  DRAW IT
    Base& ref = derived;
    ref.verify() -> virtual     -> Derived::verify()
                 -> nonvirtual  -> Base::verify()
    Assumes matching signatures and an override in the virtual case.

Cross-questions:
  > [Likely] Return type alone? It cannot distinguish overloads.
  > [Likely] Why override keyword? The compiler detects accidental signature mismatches.
Linked project/block: C++ OOP lane / hypothetical CertiVault verifier design
My project: ____

--- MOST IMPORTANT ---

P03  Q: Why use a virtual destructor and RAII?
[Likely]
Why they ask: Reason about ownership.
Answer outline:
  - A base pointer may own a derived object.
  - Ordinary deletion through that base needs a virtual destructor.
  - RAII releases owned resources when the owning object leaves scope.
  - Prefer unique_ptr for exclusive ownership.

Cross-questions:
  > [Likely] Why avoid raw owning pointers? Exception paths can leak resources.
  > [Likely] Shared pointer cycle? Use weak_ptr for a non-owning back edge.
Linked project/block: C++ OOP lane / hypothetical CertiVault verifier design
My project: ____

P04  Q: Why prefer composition for OCR and storage?
[Likely]
Why they ask: Control coupling.
Answer outline:
  - A verifier uses a reader and a store.
  - Inject them as dependencies.
  - Replace one without changing the other.
  - Test with an in-memory fake and a failing reader.

Cross-questions:
  > [Likely] Inheritance still useful? A small stable interface can express
    substitutability.
  > [Likely] Liskov violation? A substitute silently changing the promised meaning of
    success breaks callers.
Linked project/block: C++ OOP lane / hypothetical CertiVault verifier design
My project: ____

P05  Q: When is a singleton justified?
[Likely]
Why they ask: Spot hidden global state.
Answer outline:
  - A singleton limits construction to a single instance in its scope.
  - A function-local static is an option in C++.
  - Mutable global access couples tests.
  - Prefer injecting a configured shared dependency when possible.

Cross-questions:
  > [Likely] Thread-safe initialisation enough? Later mutable operations still need
    synchronisation.
  > [Likely] One per cluster? Separate processes can each have an instance.
Linked project/block: C++ OOP lane / hypothetical CertiVault verifier design
My project: ____

--- IMPORTANT ---

P06  Q: What is object slicing?
[Likely]
Why they ask: Recognise value semantics.
Answer outline:
  - Copying a derived value into a base object retains only the base part.
  - Derived state is lost.
  - Virtual calls then see a base object.
  - Pass a base reference or use an owning polymorphic pointer.

Cross-questions:
  > [Likely] Does const prevent slicing? A const base value still slices.
  > [Likely] Collection of subtypes? Use a vector of unique_ptr to base with safe
    destruction.
Linked project/block: C++ OOP lane / hypothetical CertiVault verifier design
My project: ____

STORY DRILL  /  hypothetical
A provider change breaks tests across the API. Locate direct SDK construction, inject a
small adapter, then run the same success and timeout contract tests against both
implementations.
2027 watch [Likely] - Be ready to shrink an overengineered class hierarchy into a small
testable interface.

========================================================================
Q  /  SQL
========================================================================

--- FAQ ---

Q01  Q: How do you keep users with zero completed jobs in a LEFT JOIN?
[Likely]
Why they ask: Preserve unmatched rows.
Answer outline:
  - Start with users on the left.
  - Match jobs by user and put the done filter in ON.
  - Count a non-null job key.
  - Group by user ID so each user appears once.

  DRAW IT
    Users     Done jobs          LEFT JOIN       COUNT(job.id)
      1       11,12              (1,11),(1,12)       2
      2       none               (2,NULL)            0
    WHERE job.status='done' discards the placeholder for user 2.

Cross-questions:
  > [Likely] Why avoid WHERE status='done'? It rejects the NULL-extended rows.
  > [Likely] Why avoid COUNT(*)? It counts the placeholder row for an unmatched user.
Linked project/block: SQL practice fixture / relational version of CertiVault / Q01
My project: ____

Q02  Q: Find the second highest distinct salary.
[Reported: https://www.geeksforgeeks.org/interview-experiences/daffodil-software-interview-experience-for-software-developer-on-campus/]
Why they ask: Handle tied values and absent results.
Answer outline:
  - Find the maximum salary.
  - Exclude all salaries equal to it.
  - Take the maximum of the remainder.
  - The aggregate returns NULL when no lower salary exists.

Cross-questions:
  > [Likely] Need employee names too? Match employees to the computed salary.
  > [Likely] Nth distinct salary? Use DENSE_RANK and filter in an outer query.
Linked project/block: SQL practice fixture / relational version of CertiVault / Q02
My project: ____

--- MOST IMPORTANT ---

Q03  Q: Return the latest job per user deterministically.
[Likely]
Why they ask: Resolve ties and retain row details.
Answer outline:
  - Partition jobs by user.
  - Sort timestamps descending.
  - Add job ID descending as a tie-breaker.
  - Filter ROW_NUMBER to one in the outer query.

Cross-questions:
  > [Likely] Why not just MAX(time)? It does not identify one job when timestamps tie.
  > [Likely] Keep all latest ties? Use RANK on time alone.
Linked project/block: SQL practice fixture / relational version of CertiVault / Q03
My project: ____

Q04  Q: Find users with at least two completed jobs.
[Likely]
Why they ask: Understand filtering order.
Answer outline:
  - Filter completed rows with WHERE.
  - Group remaining rows by user.
  - Compute the count for each group.
  - Apply HAVING to the aggregate.

Cross-questions:
  > [Likely] Why not WHERE COUNT(*)? Groups have not been formed yet.
  > [Likely] Logical order? FROM and joins, WHERE, GROUP BY, HAVING, SELECT, ORDER BY.
Linked project/block: SQL practice fixture / relational version of CertiVault / Q04
My project: ____

Q05  Q: Which users have never submitted a job?
[Likely]
Why they ask: Understand SQL three-valued logic.
Answer outline:
  - Start with each user.
  - Correlate a subquery on their ID.
  - Keep rows for which no match exists.
  - A NULL owner in the jobs table cannot match any user ID.

Cross-questions:
  > [Likely] Why NOT IN can fail? A NULL in its result can make nonmatches unknown.
  > [Likely] Alternative? LEFT JOIN and test a non-null right key for NULL.
Linked project/block: SQL practice fixture / relational version of CertiVault / Q05
My project: ____

--- IMPORTANT ---

Q06  Q: Compare ROW_NUMBER, RANK and DENSE_RANK.
[Likely]
Why they ask: Understand tie semantics.
Answer outline:
  - ROW_NUMBER assigns a unique position.
  - RANK shares positions and leaves gaps.
  - DENSE_RANK shares positions without gaps.
  - Include a tie-breaker only where a strict order is required.

  DRAW IT
    salary   ROW_NUMBER   RANK   DENSE_RANK
     90          1          1        1
     90          2          1        1
     80          3          3        2

Cross-questions:
  > [Likely] Scores 90,90,80? RANK gives 1,1,3 and DENSE_RANK gives 1,1,2.
  > [Likely] Top two people or tiers? Use ROW_NUMBER for people and DENSE_RANK for
    tiers.
Linked project/block: SQL practice fixture / relational version of CertiVault / Q06
My project: ____

Q07  Q: How do you compute a running completion count?
[Likely]
Why they ask: Distinguish aggregate and window results.
Answer outline:
  - Keep one row per job.
  - Map completed rows to one and others to zero.
  - Partition by owner and order by time then ID.
  - Specify ROWS from the start through the current row.

Cross-questions:
  > [Likely] Why an explicit frame? Peer rows can otherwise share a cumulative result
    with some defaults.
  > [Likely] How to reset daily? Add the business date to the partition after choosing a
    timezone.
Linked project/block: SQL practice fixture / relational version of CertiVault / Q07
My project: ____

Q08  Q: Find duplicate submissions per user.
[Likely]
Why they ask: Choose the correct grain.
Answer outline:
  - Define a duplicate using user and operation key.
  - Exclude absent keys if unknown.
  - Group by both columns and keep counts above one.
  - Inspect payloads before deciding whether retries were safe.

Cross-questions:
  > [Likely] Prevent duplicates? Enforce a unique scoped key after cleaning conflicts.
  > [Likely] Same key, different payload? Reject the conflict and preserve the original.
Linked project/block: SQL practice fixture / relational version of CertiVault / Q08
My project: ____

STORY DRILL  /  hypothetical
A report drops users with no completions. Compare user IDs before and after filtering,
move the filter into ON and test a user with only failed jobs plus one with none.
2027 watch [Likely] - Audit a generated query for NULLs, duplicated joins and
cross-tenant aggregation.

========================================================================
S  /  SOFTWARE SYSTEM DESIGN
========================================================================

--- FAQ ---

S01  Q: Design a document verification service like CertiVault.
[Likely]
Why they ask: Translate requirements into boundaries.
Answer outline:
  - Clarify document sizes, users, retention and reviewer roles.
  - Authenticate upload and store private objects separately from metadata.
  - Queue OCR by document ID and expose an authorised status endpoint.
  - Record decisions and route uncertain cases to review.

  DRAW IT
    Client -> API -> private object store (bytes)
               |---> database (owner, state, decisions)
               +---> queue -> OCR worker -> save result
    Client -> authorised status API -> database -> reviewer

Cross-questions:
  > [Likely] Why asynchronous? OCR may exceed request deadlines and queues buffer
    bursts.
  > [Likely] Where can it fail? A saved object without metadata needs reconciliation or
    expiry.
Linked project/block: CertiVault / A1 and A10 design practice
My project: ____

S02  Q: How do you keep a retried upload from creating two jobs?
[Likely]
Why they ask: Preserve one logical effect.
Answer outline:
  - Scope an operation key to the authenticated caller.
  - Atomically save a request fingerprint and job ID.
  - Publish durable pending work with a retryable dispatcher.
  - Reconcile uncertain effects before replaying them.

  DRAW IT
    POST(key K) -> save job J + pending event -> response lost
    POST(key K) -> same fingerprint? -> return J
    Dispatcher -> queue -> worker -> receipt for J
    Crash after external write? Reconcile with the provider first.

Cross-questions:
  > [Likely] Different content with the same key? Return a conflict.
  > [Likely] Worker dies after finishing? Check the durable receipt before attempting
    the effect again.
Linked project/block: CertiVault / A1 and A10 design practice
My project: ____

--- MOST IMPORTANT ---

S03  Q: How would you size workers and handle a sudden burst?
[Likely]
Why they ask: Use units and recognise saturation.
Answer outline:
  - Estimate arrivals per second and mean service seconds.
  - Multiply for average busy worker slots under stable load.
  - Add measured headroom for variability and failures.
  - Bound queues and watch age as well as depth.

Cross-questions:
  > [Likely] Toy case with 4 jobs/s and 2 s per job? Eight slots are busy on average, so
    plan more than eight for sustained variability.
  > [Likely] Adding workers hurts? Inspect database limits, provider quotas and CPU
    contention.
Linked project/block: CertiVault / A1 and A10 design practice
My project: ____

S04  Q: Where would you use Redis and how do you handle stale results?
[Likely]
Why they ask: Identify consistency boundaries.
Answer outline:
  - Keep durable decisions in the database.
  - Authorise before reading cached content.
  - Scope keys by tenant and resource version.
  - Invalidate after commits and use bounded expiry for recovery.

  DRAW IT
    Read:  authorise -> cache hit -> return permitted version
                            miss -> DB -> cache -> return
    Write: commit DB -> invalidate old key -> refresh on demand

Cross-questions:
  > [Likely] Cache unavailable? Fall back with rate limits and protect the database.
  > [Likely] Stampede? Coalesce concurrent misses and stagger expirations.
Linked project/block: CertiVault / A1 and A10 design practice
My project: ____

S05  Q: How do you investigate p95 latency after a deployment?
[Likely]
Why they ask: Separate measurement from guesswork.
Answer outline:
  - Reproduce with matched traffic.
  - Break traces into API, database, queue and worker spans.
  - Compare slow requests by release and document type.
  - Roll back if needed then rerun the same case.

  DRAW IT
    Request A   API  [==]  queue [==========]  OCR [==]
    Request B   API  [==]  queue [=]           OCR [===========]
    Compare the spans of each slow request before choosing a fix.

Cross-questions:
  > [Likely] Can you add stage p95s? No, different requests may be slow at each stage.
  > [Likely] Healthy median but slow p95? Inspect tail cases like retries or large
    files.
Linked project/block: CertiVault / A1 and A10 design practice
My project: ____

--- IMPORTANT ---

S06  Q: Design a rate limiter for uploads.
[Likely]
Why they ask: Balance fairness and throughput.
Answer outline:
  - Identify callers by trusted tenant and user IDs.
  - A token bucket refills at a steady rate up to a cap.
  - Consume tokens atomically before expensive work.
  - Return 429 and retry guidance when exhausted.

Cross-questions:
  > [Likely] Fixed window weakness? Bursts can straddle a boundary.
  > [Likely] Backend for counters fails? Use a bounded local fallback or deny high-cost
    requests according to risk.
Linked project/block: CertiVault / A1 and A10 design practice
My project: ____

S07  Q: When should you introduce replicas or shards?
[Likely]
Why they ask: Avoid premature distribution.
Answer outline:
  - Measure read load, write load and working set first.
  - Tune slow queries and indexes.
  - Replicas can serve tolerably stale reads.
  - Shard only with a stable partition strategy and a plan for hot keys.

Cross-questions:
  > [Likely] Read immediately after approval? Read from the authoritative node or
    enforce a freshness condition.
  > [Likely] One huge tenant? A tenant-only key can create a hot partition.
Linked project/block: CertiVault / A1 and A10 design practice
My project: ____

S08  Q: Design a URL shortener as a transfer exercise.
[Likely]
Why they ask: Apply the same reasoning to a new product.
Answer outline:
  - Clarify expiry and editability.
  - Create a unique code with conflict handling.
  - Store the target and expiry and cache popular lookups.
  - Use temporary redirects when destinations can change.

Cross-questions:
  > [Likely] What about analytics? Record events asynchronously and define retry
    deduplication.
  > [Likely] Can a short code protect a private document? No, enforce access checks
    separately.
Linked project/block: CertiVault / A1 and A10 design practice
My project: ____

S09  Q: How do you release a changed API without breaking old workers?
[Likely]
Why they ask: Manage compatibility across versions.
Answer outline:
  - Introduce optional fields and tolerant readers first.
  - Deploy compatible consumers before new producers.
  - Monitor errors by schema version during rollout.
  - Retire old fields after queued messages and clients have migrated.

Cross-questions:
  > [Likely] Rollback risk? Old workers must still understand newly queued payloads.
  > [Likely] How do you prove compatibility? Replay saved redacted fixtures against both
    versions.
Linked project/block: CertiVault / A1 and A10 design practice
My project: ____

STORY DRILL  /  hypothetical
A timeout creates duplicate OCR jobs. Correlate request keys, job IDs and worker
receipts. Reproduce a lost response, add atomic deduplication, then replay the retry and
a worker restart.
2027 watch [Likely] - Estimate cost per successful document and defend a graceful
fallback under a provider outage.

========================================================================
CPP-LAB  /  Copy from #include through the end of main into patterns.cpp
========================================================================
Use C++17 with assertions enabled. Example: g++ -std=c++17 patterns.cpp -o patterns
Run the executable. Passing assertions produce no output. Arrays fit an int
index and arithmetic fits long long. Check preconditions before reuse.

#include <algorithm>
#include <cassert>
#include <functional>
#include <queue>
#include <stack>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

// D01  Two pointers | sorted input, distinct positions
bool pairSum(const vector<int>& a, long long target) {
    int i = 0, j = int(a.size()) - 1;
    while (i < j) {
        long long s = 1LL * a[i] + a[j];
        if (s == target) return true;
        if (s < target) ++i; else --j;
    }
    return false;
}

// D02  Sliding window | longest substring of distinct bytes
int uniqueLen(const string& s) {
    vector<int> last(256, -1);
    int left = 0, best = 0;
    for (int r = 0; r < int(s.size()); ++r) {
        unsigned char c = s[r];
        left = max(left, last[c] + 1);
        last[c] = r;
        best = max(best, r - left + 1);
    }
    return best;
}

// D03  Binary search | first index with value >= x
int firstGE(const vector<int>& a, int x) {
    int l = 0, r = int(a.size());
    while (l < r) {
        int m = l + (r - l) / 2;
        if (a[m] < x) l = m + 1; else r = m;
    }
    return l;
}

// D04  Hashing | count subarrays with sum k
long long countK(const vector<int>& a, long long k) {
    unordered_map<long long,long long> freq{{0,1}};
    long long sum = 0, ans = 0;
    for (int x : a) {
        sum += x;
        ans += freq[sum - k];
        ++freq[sum];
    }
    return ans;
}

// D05  Monotonic stack | next strictly greater index
vector<int> nextGreater(const vector<int>& a) {
    vector<int> ans(a.size(), -1);
    stack<int> wait;
    for (int i = 0; i < int(a.size()); ++i) {
        while (!wait.empty() && a[wait.top()] < a[i]) {
            ans[wait.top()] = i;
            wait.pop();
        }
        wait.push(i);
    }
    return ans;
}

// D06  Linked list | reverse an acyclic chain in place
struct Node { int x; Node* next; };
Node* reverseList(Node* head) {
    Node* prev = nullptr;
    while (head) {
        Node* after = head->next;
        head->next = prev;
        prev = head;
        head = after;
    }
    return prev;
}

// D07  Tree | height in nodes
struct Tree { Tree *left, *right; };
int height(Tree* t) {
    if (!t) return 0;
    return 1 + max(height(t->left), height(t->right));
}

// D08  Heap | precondition 1 <= k <= a.size()
int kthLargest(const vector<int>& a, int k) {
    priority_queue<int,vector<int>,greater<int>> h;
    for (int x : a) {
        h.push(x);
        if (int(h.size()) > k) h.pop();
    }
    return h.top();
}

// D09  Graph + FIFO queue | valid vertex IDs, unit edges
vector<int> distances(const vector<vector<int>>& g, int src) {
    vector<int> d(g.size(), -1);
    queue<int> q;
    d[src] = 0;
    q.push(src);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : g[u]) if (d[v] == -1) {
            d[v] = d[u] + 1;
            q.push(v);
        }
    }
    return d;
}

// D10  DP | maximum non-adjacent sum, empty choice allowed
long long bestSum(const vector<int>& a) {
    long long prev2 = 0, prev = 0;
    for (int x : a) {
        long long now = max(prev, prev2 + x);
        prev2 = prev;
        prev = now;
    }
    return prev;
}

int main() {
    assert(pairSum({2,2},4) && !pairSum({},0));
    assert(uniqueLen("abba")==2 && uniqueLen("")==0);
    assert(firstGE({1,3,3},3)==1 && firstGE({},5)==0);
    assert(countK({0,0},0)==3 && countK({1,-1,1},1)==3);
    assert(nextGreater({2,2,3})==vector<int>({2,2,-1}));
    Node b{2,nullptr}, a{1,&b};
    assert(reverseList(&a)==&b && b.next==&a && !a.next);
    Tree leaf{nullptr,nullptr}, root{&leaf,nullptr};
    assert(height(&root)==2 && height(nullptr)==0);
    assert(kthLargest({9,9,5},2)==9);
    assert(distances({{1},{0},{}},0)==vector<int>({0,1,-1}));
    assert(bestSum({2,7,9,3,1})==12 && bestSum({-5})==0);
}

========================================================================
SQL-LAB  /  Run in a fresh SQLite database with window functions
========================================================================
Copy from CREATE TABLE through Q08. Deliberate duplicates and missing values
make incorrect queries visible. Verify dialect differences in current docs.

-- SQLite practice fixture. Times are integer ticks. Salaries are toy units.
CREATE TABLE users(id INTEGER PRIMARY KEY, salary INTEGER);
CREATE TABLE jobs(id INTEGER PRIMARY KEY, uid INTEGER, t INTEGER,
                  status TEXT, op TEXT);
INSERT INTO users VALUES (1,90),(2,90),(3,80),(4,70);
INSERT INTO jobs VALUES (11,1,1,'done','a'),(12,1,2,'done','a'),
 (13,1,2,'error','b'),(14,2,1,'error','a'),(15,3,3,'done','c'),
 (16,NULL,4,'error',NULL);

-- Q01
SELECT u.id, COUNT(j.id) FROM users u
LEFT JOIN jobs j ON j.uid=u.id AND j.status='done'
GROUP BY u.id ORDER BY u.id;

-- Q02
SELECT MAX(salary) FROM users
WHERE salary < (SELECT MAX(salary) FROM users);

-- Q03
WITH ranked AS (
  SELECT uid,id,ROW_NUMBER() OVER
    (PARTITION BY uid ORDER BY t DESC,id DESC) AS rn
  FROM jobs WHERE uid IS NOT NULL
)
SELECT uid,id FROM ranked WHERE rn=1 ORDER BY uid;

-- Q04
SELECT uid,COUNT(*) FROM jobs WHERE status='done'
GROUP BY uid HAVING COUNT(*)>=2 ORDER BY uid;

-- Q05
SELECT u.id FROM users u WHERE NOT EXISTS
  (SELECT 1 FROM jobs j WHERE j.uid=u.id) ORDER BY u.id;

-- Q06
SELECT id,ROW_NUMBER() OVER (ORDER BY salary DESC,id),
 RANK() OVER (ORDER BY salary DESC),
 DENSE_RANK() OVER (ORDER BY salary DESC)
FROM users ORDER BY salary DESC,id;

-- Q07
SELECT id,SUM(CASE WHEN status='done' THEN 1 ELSE 0 END)
 OVER (PARTITION BY uid ORDER BY t,id
       ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)
FROM jobs WHERE uid IS NOT NULL ORDER BY uid,t,id;

-- Q08
SELECT uid,op,COUNT(*) FROM jobs
WHERE op IS NOT NULL AND uid IS NOT NULL
GROUP BY uid,op HAVING COUNT(*)>1 ORDER BY uid,op;

Expected results in SELECT column order (one tuple per row)
Q01  [(1, 2), (2, 0), (3, 1), (4, 0)]
Q02  [(80,)]
Q03  [(1, 13), (2, 14), (3, 15)]
Q04  [(1, 2)]
Q05  [(4,)]
Q06  [(1, 1, 1, 1), (2, 2, 1, 1), (3, 3, 3, 2), (4, 4, 4, 3)]
Q07  [(11, 1), (12, 2), (13, 2), (14, 0), (15, 1)]
Q08  [(1, 'a', 2)]

========================================================================
PROJECT DEFENCE  /  SDE RESUME
========================================================================
Lead with CertiVault. Show one real request path, a test and a deployment
artifact. Pick only skills you can explain from your code, such as Express,
MongoDB, Redis, BullMQ, S3, Docker, GitHub Actions and C++ problem solving.
For Python backend roles add A1 after the API and tests work.

Weak: "I used Redis because it is fast."
Stronger: "The repeated operation was ____. I compared ____ with ____.
The deciding constraint was ____. A stale result could cause ____.
I tested ____ and observed ____ under ____." Leave out unmeasured claims.

For a failure story, include your own contribution, a rejected hypothesis,
the smallest reproducible test, the change and a reason it could regress.
Never share credentials, personal documents or unredacted user logs.

SOURCES  /  researched 28 December 2026
Public accounts are anecdotal. AmbitionBox interview pages were blocked.
Use engine-specific isolation guarantees and verify in current docs.
1. MakeMyTrip campus account, GeeksforGeeks
   https://www.geeksforgeeks.org/interview-experiences/makemytrip-interview-experience-for-internsde-on-campus-2022/
2. Park+ internship and SDE account, LeetCode Discuss
   https://leetcode.com/discuss/post/4683236/Park%2B-or-Intern-%2B-SDE-1-or-Gurugram-or-New-Grad-%282024%29-or-Off-Campus/
3. Daffodil campus account, GeeksforGeeks
   https://www.geeksforgeeks.org/interview-experiences/daffodil-software-interview-experience-for-software-developer-on-campus/
4. Backend internship account, LeetCode Discuss
   https://leetcode.com/discuss/post/7703521/title-sde-internship-interview-experienc-sbqj/
5. PostgreSQL transaction isolation
   https://www.postgresql.org/docs/19/transaction-iso.html
6. MDN overview of HTTP
   https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview
7. DSA pattern catalogue, GitHub
   https://github.com/KingsleyAmankwah/DSA-Patterns-Grokking-Coding-Interview
8. AWS Builders Library, safe retries
   https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/
