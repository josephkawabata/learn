/* AP CSP course content. Questions are original; official items stay on College Board's site. */
(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.APCSP = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function distinctPush(list, text) {
    var s = String(text);
    if (s === "" || list.indexOf(s) !== -1) return;
    list.push(s);
  }
  function mc(stem, correct, wrongs, solution) {
    var texts = [];
    distinctPush(texts, correct);
    wrongs.forEach(function (text) { distinctPush(texts, text); });
    ["a different value than the traced result", "the program stops with an error", "every branch runs"].forEach(function (text) {
      if (texts.length < 4) distinctPush(texts, text);
    });
    if (texts.length !== 4) throw new Error("need 4 distinct choices");
    var bag = texts.map(function (text, i) { return { text: text, ok: i === 0 }; });
    bag = shuffle(bag);
    var correctIndex = bag.findIndex(function (item) { return item.ok; });
    return {
      stem: stem, choices: bag.map(function (item) { return item.text; }),
      correct: correctIndex, multi: false, solution: solution
    };
  }
  function multi(stem, rights, wrongs, solution) {
    var texts = [];
    rights.slice(0, 2).forEach(function (text) { distinctPush(texts, text); });
    wrongs.forEach(function (text) { distinctPush(texts, text); });
    if (texts.length < 4) throw new Error("need 4 distinct choices");
    var bag = texts.slice(0, 4).map(function (text, i) { return { text: text, ok: i < 2 }; });
    bag = shuffle(bag);
    var correct = [];
    bag.forEach(function (item, i) { if (item.ok) correct.push(i); });
    return { stem: stem, choices: bag.map(function (item) { return item.text; }), correct: correct, multi: true, solution: solution };
  }
  function runCode(src, opt) {
    if (!globalThis.APINTERP) throw new Error("interpreter missing");
    return globalThis.APINTERP.run(src, opt);
  }

  var ideas = [
    { id: "CRD", name: "Creative Development", weight: 8, blurb: "How people collaborate, define a program's purpose, and find mistakes." },
    { id: "DAT", name: "Data", weight: 14, blurb: "Bits, compression, and getting information out of data." },
    { id: "AAP", name: "Algorithms and Programming", weight: 23, blurb: "The largest part of the exam: pseudocode, lists, procedures, and efficiency." },
    { id: "CSN", name: "Computer Systems and Networks", weight: 9, blurb: "How the Internet moves packets, stays up, and shares work." },
    { id: "IOC", name: "Impact of Computing", weight: 16, blurb: "Who is helped, who is harmed, and how to compute safely." }
  ];

  var topics = [
    { id: "1.1", idea: "CRD", title: "Collaboration", widget: "", lesson: "Useful programs are rarely a solo performance. Partners split the work, review each other's pieces, and keep a shared plan so a new person can see what was tried. A diverse team catches purposes and biases one person would miss. Document decisions, not only the final code." },
    { id: "1.2", idea: "CRD", title: "Program function and purpose", widget: "", lesson: "Every program is built for someone and for a job: the inputs it needs, the outputs it produces, and the behavior in between. Before writing code, name the user and one sentence of purpose. If you cannot say what should happen for a sample input, the program is not specified yet." },
    { id: "1.3", idea: "CRD", title: "Program design and development", widget: "", lesson: "Development is a loop: investigate, design, prototype, test, and reflect. Start with a small version that runs, then add one feature at a time. Comments and clear names are part of the design, because future you is a collaborator too. Incremental testing finds the change that broke the program." },
    { id: "1.4", idea: "CRD", title: "Identifying and correcting errors", widget: "", lesson: "A syntax error means the program is not written in a form the computer can read. A logic error runs but does the wrong thing. A runtime error stops while the program is going, such as an index past the end of a list. Test with inputs you can compute by hand, including edges: empty, one item, and the largest case you care about." },
    { id: "2.1", idea: "DAT", title: "Binary numbers", widget: "binary", lesson: "A bit is one yes-or-no. With n bits you can represent 2^n different patterns. Place values in binary are 1, 2, 4, 8, and so on. Overflow happens when the result needs more bits than you have. A fixed number of bits also rounds real numbers: some decimals cannot be stored exactly." },
    { id: "2.2", idea: "DAT", title: "Data compression", widget: "compress", lesson: "Compression stores the same information with fewer bits when there is a pattern. Lossless compression can be undone perfectly, which is what you want for text and program code. Lossy compression throws away details a person may not notice, which is common for photos, music, and video. You cannot assume a lossy file will match the original bit for bit." },
    { id: "2.3", idea: "DAT", title: "Extracting information from data", widget: "", lesson: "Data becomes information when you filter, sort, or summarize it for a question. A chart can reveal a trend a raw table hides, and it can also mislead if the scale is cropped. Correlation in a table is not the same as a cause. Cleaning data means deciding what to do with blanks, duplicates, and impossible values, and writing that decision down." },
    { id: "2.4", idea: "DAT", title: "Using programs with data", widget: "", lesson: "Programs transform data: they read it, compute, and write new data. Combining two datasets can answer a question neither set answers alone, but only if the shared column really means the same thing. Metadata is data about the data, such as when a photo was taken. Large datasets need programs because a person cannot scan every row." },
    { id: "3.1", idea: "AAP", title: "Variables and assignments", widget: "", lesson: "A variable is a name for a value that can change. Assignment evaluates the right-hand side first, then stores a copy in the variable. On the exam the arrow is written as <- . Reusing a name replaces the old value. Swapping two variables needs a temporary name, or one of the values is lost." },
    { id: "3.2", idea: "AAP", title: "Data abstraction", widget: "", lesson: "A list is one name for a sequence of values. Giving the list a name lets the rest of the program ignore how many items there are. A number, a string, and a list are different types of data. Abstraction here means the caller uses the list without rewriting every element by hand." },
    { id: "3.3", idea: "AAP", title: "Mathematical expressions", widget: "", lesson: "The exam uses + - * / and MOD. Division is ordinary division, so 17 / 5 is 3.4, not 3. MOD is the remainder: 17 MOD 5 is 2. MOD has the same precedence as * and /. A common use is n MOD 2 to test even or odd. Order of operations matches ordinary math." },
    { id: "3.4", idea: "AAP", title: "Strings", widget: "", lesson: "A string is a sequence of characters. Joining strings with + builds a new string. The length of a string is the number of characters, including spaces. Strings and numbers are different: \"12\" joined to \"3\" is \"123\", while 12 + 3 is 15." },
    { id: "3.5", idea: "AAP", title: "Boolean expressions", widget: "gates", lesson: "A Boolean expression is either true or false. Comparisons such as =, ≠, <, and > produce Booleans. NOT flips a Boolean. AND is true only when both sides are true. OR is true when at least one side is true. Parentheses make the grouping obvious." },
    { id: "3.6", idea: "AAP", title: "Conditionals", widget: "", lesson: "IF runs a block only when its condition is true. IF/ELSE runs one block or the other, never both. The condition is checked once, at the moment the IF is reached. Later changes to a variable do not go back and re-choose." },
    { id: "3.7", idea: "AAP", title: "Nested conditionals", widget: "", lesson: "An IF inside another IF is a nested conditional. The inner test runs only when the outer condition is true. You can often write the same decision as one IF with AND, but nesting is clearer when the second question only makes sense after the first." },
    { id: "3.8", idea: "AAP", title: "Iteration", widget: "", lesson: "REPEAT n TIMES runs a block a fixed number of times. REPEAT UNTIL (condition) checks the condition before each pass and stops when the condition becomes true, so the body can run zero times. FOR EACH visits every element of a list. A loop that never makes its UNTIL condition true does not end." },
    { id: "3.9", idea: "AAP", title: "Developing algorithms", widget: "", lesson: "An algorithm is a precise sequence that solves a problem. Sequencing, selection, and iteration are enough to build search, accumulation, and robot navigation. Write the steps so a person who has not seen your thinking can follow them. The robot turns in place; only MOVE_FORWARD changes its square." },
    { id: "3.10", idea: "AAP", title: "Lists", widget: "", lesson: "Exam lists are indexed starting at 1, not 0. APPEND adds at the end. INSERT shifts later items right. REMOVE shifts later items left. An index less than 1 or greater than the length is an error. LENGTH tells you how many items there are now, which changes after insert and remove." },
    { id: "3.11", idea: "AAP", title: "Binary search", widget: "", lesson: "Binary search only works on a sorted list. Each step throws away half of the remaining items, so it is much faster than checking every element on a long sorted list. On an unsorted list, binary search can miss the value. Linear search checks items one by one and works whether or not the list is sorted." },
    { id: "3.12", idea: "AAP", title: "Calling procedures", widget: "", lesson: "A procedure call runs that procedure's block with the arguments you pass. Arguments are copied, so assigning to the parameter does not change the caller's variable. A procedure with RETURN hands a value back. A procedure without RETURN is used for its effect, such as DISPLAY." },
    { id: "3.13", idea: "AAP", title: "Developing procedures", widget: "", lesson: "A procedure is a named abstraction: the caller cares what it does, not every line inside. Parameters let the same procedure work on different inputs. RETURN exits the procedure immediately with a value. Breaking a long algorithm into procedures makes it easier to test one piece at a time." },
    { id: "3.14", idea: "AAP", title: "Libraries", widget: "", lesson: "A library is a collection of procedures written to be reused. Using a library lets you call a well-tested procedure instead of rebuilding it. You still need to know what the procedure expects and what it returns. Documentation is part of the library, not a courtesy." },
    { id: "3.15", idea: "AAP", title: "Random values", widget: "", lesson: "RANDOM(a, b) returns an integer from a through b, including both ends. Each integer in that range is equally likely. One call does not remember the last call. Simulations use RANDOM to stand in for an uncertain event, such as a coin or a customer arrival." },
    { id: "3.16", idea: "AAP", title: "Simulations", widget: "", lesson: "A simulation imitates a process so you can study it without running the real process. It uses a model and, often, random values. A simpler model runs faster and may miss details that matter. Vary the inputs and the random seed if you want to see whether a conclusion is stable." },
    { id: "3.17", idea: "AAP", title: "Algorithmic efficiency", widget: "", lesson: "A reasonable-time algorithm's step count grows like a polynomial in the input size, such as n or n squared. An unreasonable algorithm grows much faster, such as 2^n, and becomes impossible for modest n. A heuristic is a faster approach that is not guaranteed to find the best answer. Efficiency is about how the work grows, not about one lucky small input." },
    { id: "3.18", idea: "AAP", title: "Undecidable problems", widget: "", lesson: "An undecidable problem has no algorithm that always answers correctly for every input. The classic example is asking whether an arbitrary program will eventually stop. Undecidable is stronger than unreasonable: an unreasonable problem might still be solvable if you wait long enough. Some instances of an undecidable problem can still be solved; the point is that no single algorithm covers all instances." },
    { id: "4.1", idea: "CSN", title: "The Internet", widget: "route", lesson: "The Internet is a network of networks. A packet is a chunk of data with addressing information. Routers forward packets; they do not need one fixed path, which is why traffic can reroute. Protocols are agreed rules, such as how to address a packet and how to check that it arrived. IP addresses identify machines. The Domain Name System turns a name people remember into an address." },
    { id: "4.2", idea: "CSN", title: "Fault tolerance", widget: "", lesson: "Fault tolerance means the system keeps working when a piece fails. Redundancy, such as two paths between routers, makes that possible. If every message must cross one shared link, that link is a single point of failure. Extra paths do not make failure impossible; they make one failure less likely to cut you off." },
    { id: "4.3", idea: "CSN", title: "Parallel and distributed computing", widget: "", lesson: "Parallel computing splits work across processors at the same time. A sequential solution does one step after another. Some steps depend on earlier results and cannot be parallelized; that leftover sequential part limits the speedup. Distributed computing spreads the work across different computers, which adds communication cost." },
    { id: "5.1", idea: "IOC", title: "Beneficial and harmful effects", widget: "", lesson: "A computing innovation can help one group and harm another at the same time. Effects can be unintended: a feature built for convenience can enable surveillance. When you describe an effect, name who is affected and whether the effect was the goal. Rapid sharing of information is both the benefit and the risk." },
    { id: "5.2", idea: "IOC", title: "Digital divide", widget: "", lesson: "The digital divide is the gap between people who can use computing effectively and people who cannot. Access to devices, reliable internet, and the skills to use them all matter. A program that assumes a fast connection or a new phone leaves people out. Closing the gap is a design choice, not only a hardware purchase." },
    { id: "5.3", idea: "IOC", title: "Computing bias", widget: "", lesson: "Bias enters when the data, the categories, or the goal reflect an unfair pattern. A model trained on historical hiring data can repeat historical discrimination. Bias is not fixed by saying the code has no opinion. Look at who is missing from the data and who bears the errors." },
    { id: "5.4", idea: "IOC", title: "Crowdsourcing", widget: "", lesson: "Crowdsourcing collects work or data from a large group, often online. It can solve problems one team could not staff, and it can also collect mistakes or coordinated abuse. Science projects, map edits, and review sites are familiar examples. The result is only as trustworthy as the checks around the crowd." },
    { id: "5.5", idea: "IOC", title: "Legal and ethical concerns", widget: "", lesson: "Code you can copy is not always code you may copy. Licenses say what reuse is allowed. Personal information collected by a program creates a responsibility about consent and later use. A legal action and an ethical action are not always the same. Cite sources and do not ship data you would not want published." },
    { id: "5.6", idea: "IOC", title: "Safe computing", widget: "keys", lesson: "Phishing tries to trick you into giving up a secret. A strong password is long and not reused. Multifactor authentication asks for a second proof. Encryption scrambles data so an eavesdropper cannot read it. In the public-key picture, anyone can lock a message with your public key, and only your private key opens it. You do not send the private key." }
  ];

  var gens = [];
  function add(id, topic, idea, fn, isMulti) {
    gens.push({ id: id, topic: topic, idea: idea, variants: 4, multi: !!isMulti, next: fn });
  }

  add("1.1a", "1.1", "CRD", function () {
    return mc("A team is building a budgeting app for classmates. Which practice best matches effective collaboration?",
      "They keep a shared list of decisions and review one another's sections before combining them.",
      ["One person writes everything so there is a single style.", "They avoid comments so the code stays short.", "They wait until the night before the demo to merge everyone's files."],
      "Collaboration includes communication, shared plans, and review. Solo ownership and a last-minute merge hide mistakes.");
  });
  add("1.1b", "1.1", "CRD", function () {
    return mc("Why does a team with different backgrounds often produce a better computing innovation?",
      "Different users and risks get noticed before the program ships.",
      ["Different backgrounds make the program run faster.", "Diversity removes the need to test.", "Only similar teams can use the same programming language."],
      "Multiple perspectives improve the purpose and the design. They do not replace testing or change the speed of a CPU.");
  });
  add("1.2a", "1.2", "CRD", function () {
    var user = pick(["a night-shift nurse", "a first-year investor", "a club treasurer"]);
    return mc("A program is specified only as \"tracks money.\" Which statement is a usable purpose for " + user + "?",
      "It records each expense and shows the category total for the current month.",
      ["It uses a popular programming language.", "It has at least 200 lines.", "It runs on the newest phone."],
      "Purpose names the user's goal and the output. Language, length, and hardware are not the purpose.");
  });
  add("1.2b", "1.2", "CRD", function () {
    return mc("Which pair correctly separates input and output for a quiz program?",
      "Input: the chosen answer. Output: whether it matched the key.",
      ["Input: the score display. Output: the keyboard.", "Input: the programmer's name. Output: the compiler.", "Both the question and the score are inputs."],
      "Input is data the program receives. Output is data it produces for the user.");
  });
  add("1.3a", "1.3", "CRD", function () {
    return mc("Which sequence best describes incremental development?",
      "Build a tiny working version, test it, then add one behavior and test again.",
      ["Write the entire program, then run it once at the end.", "Design the logo before any behavior is specified.", "Delete tests after the first success so the file stays small."],
      "Incremental and iterative development finds the change that caused a failure.");
  });
  add("1.3b", "1.3", "CRD", function () {
    return mc("A classmate cannot tell what a procedure named x1 does. What is the most useful fix?",
      "Rename it for its job and add a short comment describing the inputs and the returned value.",
      ["Make the name shorter.", "Remove the parameters.", "Copy the procedure into every file that calls it."],
      "Names and comments are how collaborators read intent. Duplicating code makes later fixes diverge.");
  });
  add("1.4a", "1.4", "CRD", function () {
    return mc("A program runs and prints a total that is too small, with no error message. What kind of error is that?",
      "A logic error",
      ["A syntax error, because the machine rejected the text", "An overflow error, because every wrong number is overflow", "A network error"],
      "Logic errors produce the wrong result while the program still runs. Syntax errors prevent a clean run.");
  });
  add("1.4b", "1.4", "CRD", function () {
    return mc("Which test case is the best first check for a procedure that averages a list of scores?",
      "A list you can average by hand, plus the empty list",
      ["Only a list of 10,000 random scores", "No test, if the procedure was copied from a friend", "A test that prints the programmer's name"],
      "Hand-checkable cases catch logic errors. The empty list is an edge. A huge random list is a poor first test.");
  });

  add("2.1a", "2.1", "DAT", function () {
    var n = ri(1, 6);
    var val = Math.pow(2, n) - 1;
    return mc("What is the largest integer you can store with " + n + " bits, if the patterns start at 0?",
      String(val),
      [String(Math.pow(2, n)), String(n), String(val - 2 < 0 ? 0 : val - 2)],
      n + " bits give " + Math.pow(2, n) + " patterns, numbered 0 through " + val + ".");
  });
  add("2.1b", "2.1", "DAT", function () {
    var bits = [8, 4, 2, 1];
    var on = bits.map(function () { return Math.random() < 0.5; });
    if (!on.some(Boolean)) on[3] = true;
    var val = 0;
    on.forEach(function (bit, i) { if (bit) val += bits[i]; });
    var shown = on.map(function (bit) { return bit ? "1" : "0"; }).join("");
    return mc("The 4-bit pattern " + shown + " uses place values 8, 4, 2, 1. Which decimal value is it?",
      String(val),
      [String((val + 3) % 16), String((val + 5) % 16), String(shown.length)],
      "Add the place values whose bits are 1: " + shown + " is " + val + ".");
  });
  add("2.1c", "2.1", "DAT", function () {
    return mc("A counter uses 3 bits and currently holds 111. It adds 1. What happens?",
      "Overflow: the stored result wraps or cannot represent 8",
      ["The counter becomes 8 with the same 3 bits", "The extra bit is stored for free", "The value becomes 1111 without using another bit"],
      "111 is 7. Adding 1 needs a fourth bit. With only 3 bits the result overflows.");
  });
  add("2.2a", "2.2", "DAT", function () {
    return mc("A student compresses a short story so it can be restored character for character. Which description fits?",
      "Lossless compression",
      ["Lossy compression, because text always drops letters", "Encryption, because the file is smaller", "Sampling, because letters are measured"],
      "Lossless methods rebuild the original bits. Lossy methods discard some information. Smaller does not mean encrypted.");
  });
  add("2.2b", "2.2", "DAT", function () {
    var ch = pick(["A", "B", "C"]);
    var n = ri(4, 7);
    var raw = new Array(n + 1).join(ch);
    return mc("A run-length encoding of " + raw + " is stored as \"" + n + ch + "\". What kind of compression is this, and what does it expand back to?",
      "Lossless; it expands back to " + raw,
      ["Lossy; one " + ch + " is discarded", "Lossless; it expands to a single " + ch, "Lossy; it expands to " + n + " different letters"],
      "The count and the letter rebuild the exact run, so nothing is lost.");
  });
  add("2.3a", "2.3", "DAT", function () {
    return mc("A chart shows that ice-cream sales and sunburns rise on the same days. Which conclusion is justified?",
      "The two measurements are correlated; the chart alone does not prove that one causes the other.",
      ["Ice cream causes sunburns.", "The data must be wrong because two things moved together.", "Correlation always means the first column causes the second."],
      "Correlation is a pattern. A cause needs a reason beyond the co-movement, such as hot weather driving both.");
  });
  add("2.3b", "2.3", "DAT", function () {
    return mc("A bar chart of test scores starts the vertical axis at 80 instead of 0. What is the main risk?",
      "Small differences look larger than they are.",
      ["The average becomes impossible to compute.", "Bar charts cannot show numbers above 80.", "The chart is metadata, so the scale does not matter."],
      "A cropped axis is a common way a correct dataset produces a misleading picture.");
  });
  add("2.4a", "2.4", "DAT", function () {
    return mc("Which task most clearly needs a program rather than a person scanning rows?",
      "Finding the median of 2 million transaction amounts",
      ["Reading the three column names of a spreadsheet", "Deciding the title of a chart", "Choosing a password"],
      "Programs earn their keep when the transformation is repetitive or the dataset is too large to scan.");
  });
  add("2.4b", "2.4", "DAT", function () {
    return mc("Two tables both have a column named ID. One ID is a student number and the other is a product number. What goes wrong if you join them on ID?",
      "Rows will pair for a reason that is not meaningful.",
      ["The join will fail because the column names match.", "Metadata is removed by a join.", "The join compresses both tables."],
      "A shared name is not a shared meaning. Combining data only helps when the key refers to the same kind of thing.");
  });

  add("3.1a", "3.1", "AAP", function () {
    var a = ri(2, 9), b = ri(1, 5);
    var code = "x \u2190 " + a + "\ny \u2190 x\nx \u2190 " + b + "\nDISPLAY(y)";
    var ran = runCode(code.replace(/\u2190/g, "<-"));
    return mc("What does this program display?\n" + code, ran.text, [String(b), String(a + b), String(a - b)],
      "y stores a copy of the old x before x is replaced, so y is still " + ran.text + ".");
  });
  add("3.1b", "3.1", "AAP", function () {
    return mc("A programmer writes a \u2190 b and then b \u2190 a, hoping to swap the values. What is missing?",
      "A temporary variable that holds the original a",
      ["A REPEAT loop", "A library", "A string concatenation"],
      "After a \u2190 b, the original a is gone. A temporary name keeps it so it can be written into b.");
  });
  add("3.2a", "3.2", "AAP", function () {
    return mc("Which change is the best use of a list as data abstraction?",
      "Store 30 daily temperatures in one list instead of 30 separate variables.",
      ["Replace the list with 30 procedures that each return a constant.", "Store the temperatures in the procedure's name.", "Use one integer and hope the other days are similar."],
      "A list lets the same loop process every day. Separate variables force you to repeat code.");
  });
  add("3.2b", "3.2", "AAP", function () {
    return mc("A list named scores holds several numbers. Which statement is true?",
      "The program can loop over scores without naming each element.",
      ["The length of scores can never change.", "scores is a Boolean.", "An index of 0 is the first element on the exam reference sheet."],
      "The list name stands for the whole collection. Exam lists are 1-based, and their length changes when you append or remove.");
  });
  add("3.3a", "3.3", "AAP", function () {
    var a = ri(10, 40), b = ri(3, 9);
    var code = "DISPLAY(" + a + " MOD " + b + ")";
    var ran = runCode(code);
    return mc("What does this display?\n" + code, ran.text,
      [String(Math.floor(a / b)), String((a % b + 1) % b), String(a / b)],
      a + " divided by " + b + " leaves remainder " + ran.text + ". MOD is the remainder, not the quotient.");
  });
  add("3.3b", "3.3", "AAP", function () {
    return mc("What does 7 / 2 evaluate to in the exam's arithmetic?",
      "3.5",
      ["3", "1", "2"],
      "The / operator is ordinary division. 7 / 2 is 3.5. MOD would be used for a remainder.");
  });
  add("3.4a", "3.4", "AAP", function () {
    var word = pick(["cat", "hi", "go"]);
    var code = "DISPLAY(\"" + word + "\" + \"!\")\nDISPLAY(LENGTH(\"" + word + "\"))";
    return mc("After DISPLAY(\"" + word + "\" + \"!\"), which value is shown for the joined string?",
      word + "!",
      [word, String(word.length + 1), word + word],
      "Plus concatenates strings. The result has the letters of " + word + " and then an exclamation mark. LENGTH would be " + (word.length + 1) + ", but that is a different call.");
  });
  add("3.4b", "3.4", "AAP", function () {
    return mc("What is the result of \"12\" + \"3\" if both values are strings?",
      "123",
      ["15", "4", "12"],
      "String + joins characters. Numeric + would make 15. The quotes make these strings.");
  });
  add("3.5a", "3.5", "AAP", function () {
    var code = "DISPLAY((true AND false) OR true)";
    var ran = runCode(code);
    return mc("What does this display?\n" + code, ran.text, ["false", "true AND false", "an error"],
      "true AND false is false. false OR true is true. AND does not cancel a later OR.");
  });
  add("3.5b", "3.5", "AAP", function () {
    return mc("NOT (x > 5) is true. Which statement must be true?",
      "x > 5 is false",
      ["x > 5 is true", "x is a string", "x is greater than 5 and also not greater than 5"],
      "NOT flips the Boolean. If the NOT expression is true, the inner comparison is false.");
  });
  add("3.6a", "3.6", "AAP", function () {
    var n = ri(0, 6);
    var code = "n \u2190 " + n + "\nIF (n MOD 2 = 0)\n{\n  DISPLAY(\"even\")\n}\nELSE\n{\n  DISPLAY(\"odd\")\n}";
    var ran = runCode(code.replace(/\u2190/g, "<-"));
    return mc("What is displayed?\n" + code, ran.text, [ran.text === "even" ? "odd" : "even", String(n), "both even and odd"],
      n + " MOD 2 is " + (n % 2) + ", so exactly one branch runs and the display is " + ran.text + ".");
  });
  add("3.6b", "3.6", "AAP", function () {
    return mc("An IF has no ELSE. The condition is false. What runs?",
      "The IF block is skipped and the program continues after it.",
      ["The IF block still runs.", "The program ends with an error.", "A random branch runs."],
      "Without ELSE, a false condition means the block is not executed. That is not an error.");
  });
  add("3.7a", "3.7", "AAP", function () {
    var age = ri(10, 20);
    var code = "age \u2190 " + age + "\nIF (age \u2265 13)\n{\n  IF (age \u2265 18)\n  {\n    DISPLAY(\"adult\")\n  }\n  ELSE\n  {\n    DISPLAY(\"teen\")\n  }\n}\nELSE\n{\n  DISPLAY(\"child\")\n}";
    var ran = runCode(code.replace(/\u2190/g, "<-").replace(/\u2265/g, ">="));
    return mc("What is displayed?\n" + code, ran.text,
      ["adult", "teen", "child"].filter(function (x) { return x !== ran.text; }).concat(["all three"]),
      "The outer test gates the inner one. For age " + age + " the displayed word is " + ran.text + ".");
  });
  add("3.7b", "3.7", "AAP", function () {
    return mc("When is the inner IF of a nested conditional evaluated?",
      "Only when the outer condition is true",
      ["Always, before the outer condition", "Only when the outer condition is false", "Twice"],
      "The inner statement is inside the outer block, so it is reached only along that path.");
  });
  add("3.8a", "3.8", "AAP", function () {
    var n = ri(2, 5), k = ri(1, 4);
    var code = "total \u2190 0\nk \u2190 " + k + "\nREPEAT " + n + " TIMES\n{\n  total \u2190 total + k\n  k \u2190 k + 1\n}\nDISPLAY(total)";
    var ran = runCode(code.replace(/\u2190/g, "<-"));
    return mc("What is displayed?\n" + code, ran.text,
      [String(n * k), String(Number(ran.text) + k), String(n)],
      "The loop adds " + k + ", then one more, and so on, " + n + " times. The trace total is " + ran.text + ".");
  });
  add("3.8b", "3.8", "AAP", function () {
    return mc("REPEAT UNTIL (x = 5) is reached when x is already 5. How many times does the body run?",
      "0",
      ["1", "5", "It never stops"],
      "UNTIL checks before the body. A true condition at the start means the body is skipped.");
  });
  add("3.9a", "3.9", "AAP", function () {
    var code = "MOVE_FORWARD()\nMOVE_FORWARD()\nROTATE_RIGHT()\nMOVE_FORWARD()";
    var grid = [[".", ".", "."], [".", ".", "."]];
    var ran = runCode(code, { grid: grid, robot: { r: 0, c: 0, dir: "east" } });
    return mc("A robot starts at the top-left of a 2-by-3 open grid, facing east. Where is it after this code, counting rows and columns from 0?\n" + code,
      "row " + ran.robot.r + ", column " + ran.robot.c + ", facing " + ran.robot.dir,
      ["row 0, column 2, facing east", "row 1, column 1, facing east", "row 0, column 1, facing south"],
      "Two steps east reach column 2. ROTATE_RIGHT turns to face south without moving. One MOVE_FORWARD steps to row 1.");
  });
  add("3.9b", "3.9", "AAP", function () {
    return mc("Which description of the exam robot is correct?",
      "ROTATE_LEFT changes direction only. MOVE_FORWARD changes the square if the way is open.",
      ["ROTATE_LEFT moves the robot one square left.", "MOVE_FORWARD always succeeds.", "CAN_MOVE(forward) moves the robot."],
      "Turns do not translate the robot. A move into a blocked square does not succeed.");
  });
  add("3.10a", "3.10", "AAP", function () {
    var code = "nums \u2190 [4, 8, 3]\nAPPEND(nums, 1)\nDISPLAY(nums[4])\nREMOVE(nums, 1)\nDISPLAY(nums[1])";
    var ran = runCode(code.replace(/\u2190/g, "<-"));
    var parts = ran.text.split(" ");
    return mc("What two values are displayed, in order?\n" + code, ran.text,
      [parts[1] + " " + parts[0], "4 8", "1 4"],
      "Lists start at index 1. APPEND puts 1 at index 4. REMOVE of index 1 leaves 8 at the new index 1.");
  });
  add("3.10b", "3.10", "AAP", function () {
    return mc("A list has length 3. Which call produces an error?",
      "DISPLAY of index 0",
      ["DISPLAY of index 1", "DISPLAY of index 3", "APPEND of a new value"],
      "Valid indexes are 1 through LENGTH. Index 0 is out of range on the exam sheet.");
  });
  add("3.11a", "3.11", "AAP", function () {
    return mc("Binary search is used on the unsorted list [4, 1, 9, 2] to find 1. What is the risk?",
      "The algorithm can report that 1 is absent even though it is present.",
      ["Binary search is faster on unsorted data than on sorted data.", "Unsorted data makes binary search check every item, which is still correct.", "Binary search only works on lists of length 1."],
      "Each step assumes the half you keep could contain the target because the list is ordered. Without that order, discarding a half can discard the target.");
  });
  add("3.11b", "3.11", "AAP", function () {
    var n = pick([1000, 10000]);
    return mc("A sorted list has about " + n + " items. Which search does far less work than checking every item?",
      "Binary search",
      ["A search that looks at every item twice", "A search that looks at every item once", "A search that randomizes the list first and then checks every item"],
      "Halving about " + n + " items finishes in a handful of steps. Linear search still walks the list.");
  });
  add("3.12a", "3.12", "AAP", function () {
    var code = "PROCEDURE addOne(n)\n{\n  n \u2190 n + 1\n  RETURN(n)\n}\nx \u2190 4\nDISPLAY(addOne(x))\nDISPLAY(x)";
    var ran = runCode(code.replace(/\u2190/g, "<-"));
    return mc("What is displayed?\n" + code, ran.text, ["5 5", "4 4", "4 5"],
      "The parameter is a copy. RETURN sees 5, but the caller's x is still 4.");
  });
  add("3.12b", "3.12", "AAP", function () {
    return mc("A procedure has no RETURN. It is called in an assignment result \u2190 proc(). What should you expect?",
      "proc runs for its effects, and result does not receive a meaningful returned value.",
      ["result always becomes 0.", "The assignment is a syntax error because procedures cannot be called.", "result becomes the procedure's source code."],
      "RETURN is what hands a value back. A procedure used only to DISPLAY or change a list is not producing a value for the assignment.");
  });
  add("3.13a", "3.13", "AAP", function () {
    return mc("Why extract a repeated 6-line calculation into a procedure?",
      "The calculation can be tested once and called with different arguments.",
      ["Procedures always run faster than copied lines.", "A procedure can only be called once.", "Parameters make the calculation use global variables only."],
      "The procedure is an abstraction. Parameters carry the inputs. Speed is not the main reason.");
  });
  add("3.13b", "3.13", "AAP", function () {
    var code = "PROCEDURE clamp(n)\n{\n  IF (n < 0)\n  {\n    RETURN(0)\n  }\n  RETURN(n)\n}\nDISPLAY(clamp(-2))\nDISPLAY(clamp(3))";
    var ran = runCode(code);
    return mc("What is displayed?\n" + code, ran.text, ["-2 3", "0 0", "3 -2"],
      "RETURN exits immediately. Negative input returns 0. Positive input skips the IF and returns itself.");
  });
  add("3.14a", "3.14", "AAP", function () {
    return mc("Which is the best reason to call a library procedure instead of rewriting it?",
      "The behavior is already built and documented, so you can rely on its contract.",
      ["Library code never has bugs.", "Using a library removes the need to know the inputs.", "A library makes an undecidable problem decidable."],
      "Reuse is the point of a library. You still must respect what the procedure expects and returns.");
  });
  add("3.14b", "3.14", "AAP", function () {
    return mc("A library procedure is documented as sqrt(n) for n \u2265 0. Which call breaks the contract?",
      "sqrt(-4)",
      ["sqrt(0)", "sqrt(4)", "sqrt(2)"],
      "The documentation is part of the abstraction. A negative input is outside the stated domain.");
  });
  add("3.15a", "3.15", "AAP", function () {
    return mc("Which values can RANDOM(1, 3) return?",
      "1, 2, or 3, each equally likely",
      ["Only 1 or 3", "Any real number from 1 to 3", "0, 1, 2, or 3"],
      "Both ends are included, the results are integers, and each of the three integers is equally likely.");
  });
  add("3.15b", "3.15", "AAP", function () {
    return mc("A simulation calls RANDOM(1, 2) once and gets 1. What is true on the next call?",
      "It can be 1 or 2; the previous result is not remembered.",
      ["It must be 2, to balance the first call.", "It must be 1 again.", "It returns 1.5."],
      "Each call is independent. Equal likelihood is not a promise that short sequences look balanced.");
  });
  add("3.16a", "3.16", "AAP", function () {
    return mc("A coin-flip simulation uses RANDOM(0, 1). Which statement is the best use of the result?",
      "Run it many times and summarize how often 1 appears.",
      ["Run it once and treat that bit as a proved law of physics.", "Replace RANDOM with the constant 1 so the answer is stable.", "Assume 100 flips will contain exactly 50 ones."],
      "A simulation estimates a distribution by repeating a model. One trial is an anecdote.");
  });
  add("3.16b", "3.16", "AAP", function () {
    return mc("A traffic simulation ignores weather. What is the tradeoff?",
      "It is simpler, but it can miss effects that weather would cause.",
      ["Ignoring an input always makes the simulation exact.", "A simulation may not leave anything out.", "Weather would make the algorithm undecidable."],
      "Every model leaves something out. You have to decide whether the missing piece changes the decision.");
  });
  add("3.17a", "3.17", "AAP", function () {
    var n = pick([10, 20]);
    return mc("Algorithm A does about " + n + " squared steps. Algorithm B does about 2 to the power " + n + ". For large n, which statement is right?",
      "A is reasonable time. B grows too fast to be reasonable.",
      ["Both are unreasonable because they use more than one step.", "B is faster because exponents are hardware.", "A is undecidable."],
      "A polynomial such as n squared is treated as reasonable. Exponential growth is unreasonable for large n.");
  });
  add("3.17b", "3.17", "AAP", function () {
    return mc("A heuristic for packing a suitcase runs quickly but sometimes leaves empty space that a perfect pack would use. What is it?",
      "A reasonable approach that is not guaranteed to be optimal",
      ["An undecidable algorithm", "A lossless compression of the suitcase", "A binary search"],
      "Heuristics trade a guarantee for speed. They are not the same thing as an undecidable problem.");
  });
  add("3.18a", "3.18", "AAP", function () {
    return mc("Which problem is undecidable?",
      "Whether an arbitrary program eventually stops on an arbitrary input",
      ["Whether a given list of 10 numbers is sorted", "Whether 2 to the power 10 is larger than 100", "Whether a sorted list contains the value 7"],
      "There is no algorithm that answers the halting question for every program. Particular programs can still be reasoned about.");
  });
  add("3.18b", "3.18", "AAP", function () {
    return mc("How is an undecidable problem different from an unreasonable-time problem?",
      "No algorithm solves every instance of an undecidable problem. An unreasonable problem may still be solvable with enough time.",
      ["They are the same idea.", "Undecidable problems are just slow polynomials.", "Unreasonable problems cannot be stated precisely."],
      "Time and decidability are different limits. Exponential time can still finish. Undecidability means no always-correct algorithm exists.");
  });

  add("4.1a", "4.1", "CSN", function () {
    return mc("Which statement about Internet routing is accurate?",
      "Packets can take different paths, and routers forward them using addressing information.",
      ["Every packet from one city to another must use the same path.", "A packet contains only the message, with no addressing.", "The Domain Name System carries the message bytes themselves."],
      "Dynamic routing is why a broken link does not have to end the conversation. DNS translates names; it is not the packet payload.");
  });
  add("4.1b", "4.1", "CSN", function () {
    return mc("What does the Domain Name System do?",
      "It translates a human-readable name into an address used to reach a machine.",
      ["It compresses video.", "It guarantees a packet never drops.", "It replaces the need for protocols."],
      "Names are for people. Addresses are for routers. DNS is the lookup between them.");
  });
  add("4.2a", "4.2", "CSN", function () {
    return mc("A network has two disjoint paths between two cities. One path fails. What does redundancy provide?",
      "The other path can still carry traffic, so the failure is less likely to disconnect them.",
      ["Both paths fail together by definition.", "Redundancy makes failure impossible.", "The failed path is repaired by binary search."],
      "Redundancy is extra resources. It lowers the chance that one fault is fatal. It is not magic.");
  });
  add("4.2b", "4.2", "CSN", function () {
    return mc("Which design is a single point of failure?",
      "Every message between two sites must cross one shared cable.",
      ["Two independent cables connect the sites.", "Three routers can reach each other in a triangle.", "A packet can be resent if it is lost."],
      "If that one cable is cut, there is no alternate path. Alternate paths and retries are fault-tolerance tools.");
  });
  add("4.3a", "4.3", "CSN", function () {
    return mc("A task is 40% sequential and 60% able to run in parallel. What limits the speedup from more processors?",
      "The sequential 40% still has to be done in order.",
      ["Parallel work cannot use more than one processor.", "Sequential work disappears when you add processors.", "Distributed computing removes all communication."],
      "Adding processors speeds the parallel share. The ordered share, and the messages between machines, remain.");
  });
  add("4.3b", "4.3", "CSN", function () {
    return mc("How is distributed computing different from one computer using several cores?",
      "Distributed computing uses multiple computers and must pay to send data between them.",
      ["They are identical.", "Distributed computing cannot run the same algorithm.", "Cores are slower than sending data across a network."],
      "Parallelism on one machine shares memory. Distribution adds a network, which is a cost and a new way to fail.");
  });

  add("5.1a", "5.1", "IOC", function () {
    return mc("A contact-tracing app finds infections faster and also records who met whom. Which description is best?",
      "The same innovation has a beneficial effect and a harmful privacy effect.",
      ["Benefits and harms cannot come from one program.", "A harmful effect only counts if the programmer intended it.", "Recording meetings is metadata, so it is not an effect."],
      "Effects can be mixed and unintended. Intent is not required for a harm to be real.");
  });
  add("5.1b", "5.1", "IOC", function () {
    return mc("Which question is the most useful when judging a computing innovation?",
      "Who is helped, who is harmed, and was that the goal?",
      ["How many lines of code does it have?", "Is the language popular?", "Does it compile on the first try?"],
      "Impact questions name people and purposes. Code size and language popularity are not impact.");
  });
  add("5.2a", "5.2", "IOC", function () {
    return mc("A homework portal requires a broadband connection and a laptop. Which students does this design risk leaving out?",
      "Students with limited access to devices or reliable internet",
      ["Only students who dislike the subject", "No one, if the school owns a server", "Only students on the development team"],
      "The digital divide includes access and skills. Assuming a fast connection is a design decision that widens the gap.");
  });
  add("5.2b", "5.2", "IOC", function () {
    return mc("Which action best reduces a digital divide for a class tool?",
      "Offer a version that works on a shared device and a slow connection.",
      ["Require the newest phone.", "Publish only a desktop app with a large download.", "Remove captions to save bandwidth."],
      "Meeting people where their access actually is narrows the gap. Raising the hardware bar widens it.");
  });
  add("5.3a", "5.3", "IOC", function () {
    return mc("A hiring model is trained only on a company's past hires. What is the main bias risk?",
      "Past discrimination in the data can be repeated by the model.",
      ["Code cannot be biased if it contains no insulting words.", "Using data removes bias automatically.", "Bias only applies to images, not tables."],
      "The model learns the pattern in the training rows. Unfair history becomes unfair suggestions unless someone challenges the data.");
  });
  add("5.3b", "5.3", "IOC", function () {
    return mc("Which check is most relevant to computing bias?",
      "Compare error rates across groups, and ask who is missing from the data.",
      ["Count the lines of code.", "Confirm the program uses a loop.", "Measure only the average accuracy and stop."],
      "An average can look fine while one group absorbs the errors. Missing groups never appear in that average.");
  });
  add("5.4a", "5.4", "IOC", function () {
    return mc("Which is an example of crowdsourcing?",
      "Thousands of volunteers tag galaxy photos through a website.",
      ["One analyst labels 20 photos at their desk.", "A CPU runs a loop 1000 times.", "A router forwards a packet."],
      "Crowdsourcing uses a large group's contributions. A loop and a router are not a crowd.");
  });
  add("5.4b", "5.4", "IOC", function () {
    return mc("What is a real risk of crowdsourcing data?",
      "Mistakes or coordinated bad entries can enter the dataset.",
      ["A crowd always produces expert-quality labels.", "Crowdsourcing cannot be done online.", "It removes the need to check the results."],
      "Scale is the benefit and the risk. Checks, reputation, or review are part of a responsible project.");
  });
  add("5.5a", "5.5", "IOC", function () {
    return mc("You find a procedure online that solves your task. What should you do before pasting it into a project you will submit?",
      "Read the license and your course rules, and credit the source if reuse is allowed.",
      ["Paste it; public pages are always free to submit as your own.", "Change the variable names so the origin disappears.", "Translate it to another language to erase the license."],
      "Legal permission and academic honesty are different from physical ability to copy. Renaming is not attribution.");
  });
  add("5.5b", "5.5", "IOC", function () {
    return mc("A program may legally collect a location, and the user was not told. Which statement fits?",
      "A legal collection can still be an ethical problem if people did not consent.",
      ["Legal and ethical mean the same thing.", "If it is legal, no one can be harmed.", "Ethics only apply to hardware."],
      "The law is a floor, not a full description of responsible computing.");
  });
  add("5.6a", "5.6", "IOC", function () {
    return mc("In a public-key system, which key do you give to people who should send you secret messages?",
      "Your public key, which locks messages only your private key opens",
      ["Your private key, so they can practice decrypting", "Both keys, to be safe", "Neither; public-key systems do not use keys"],
      "The public key is for locking. The private key stays with you. Sending the private key defeats the scheme.");
  });
  add("5.6b", "5.6", "IOC", function () {
    return mc("Which habit best matches safe computing?",
      "A long unique password plus a second factor, and skepticism toward unexpected login links",
      ["One short password reused on every site", "Emailing your password to yourself in plain text", "Turning off encryption so messages send faster"],
      "Phishing, reuse, and plaintext secrets are common failures. Multifactor authentication and encryption reduce the damage.");
  });

  function numq(stem, answer, solution) {
    return { kind: "number", stem: stem, answer: answer, solution: solution, choices: [], correct: null, multi: false };
  }
  add("2.1d", "2.1", "DAT", function () {
    var n = ri(3, 6);
    var bits = [];
    var val = 0;
    for (var i = n - 1; i >= 0; i--) {
      var on = Math.random() < 0.5 ? 1 : 0;
      if (i === 0 && bits.every(function (b) { return b === 0; })) on = 1;
      bits.push(on);
      val += on * Math.pow(2, i);
    }
    return numq("The bit string " + bits.join("") + " uses place values from " + Math.pow(2, n - 1) + " down to 1. What decimal value is it?",
      val, "Add each place whose bit is 1. The value is " + val + ".");
  });
  add("3.3c", "3.3", "AAP", function () {
    var a = ri(12, 40), b = ri(3, 9);
    return numq("What is " + a + " MOD " + b + "?", a % b, a + " = " + Math.floor(a / b) + " × " + b + " + " + (a % b) + ".");
  });
  add("3.8c", "3.8", "AAP", function () {
    var n = ri(2, 6);
    var code = "s \u2190 0\nREPEAT " + n + " TIMES\n{\n  s \u2190 s + 2\n}\nDISPLAY(s)";
    var ran = runCode(code.replace(/\u2190/g, "<-"));
    return numq("What number does this display?\n" + code, Number(ran.text),
      "The loop adds 2, " + n + " times, so the display is " + ran.text + ".");
  });

  add("1.4m", "1.4", "CRD", function () {
    return multi("A classmate's program prints a total of 0 for the list [2, 2] and also refuses to run after a missing brace was typed. Which two statements are true?",
      ["A wrong total from a program that still runs is a logic error.", "A missing brace is a syntax error."],
      ["Both problems are overflow.", "A logic error always stops the program before any output."],
      "Syntax is about form. Logic is about meaning. Overflow is a different kind of limit.");
  }, true);
  add("2.2m", "2.2", "DAT", function () {
    return multi("Which two statements about compression are true?",
      ["Lossless compression can rebuild the original bits.", "Lossy compression saves space by discarding some information."],
      ["Lossy compression is required for program source code.", "A smaller file is proof that the data was encrypted."],
      "Text and code need lossless methods. Photos and audio often use lossy methods. Size alone does not mean secrecy.");
  }, true);
  add("3.5m", "3.5", "AAP", function () {
    return multi("Which two expressions are true?",
      ["true OR false", "NOT false"],
      ["true AND false", "NOT true"],
      "OR needs one true side. NOT flips the value. AND needs both.");
  }, true);
  add("3.8m", "3.8", "AAP", function () {
    return multi("Which two statements about exam iteration are true?",
      ["REPEAT UNTIL checks the condition before the body.", "FOR EACH visits every element of a list."],
      ["REPEAT UNTIL always runs the body at least once.", "REPEAT 0 TIMES runs the body once."],
      "A true UNTIL condition at the start skips the body. A count of 0 repeats nothing.");
  }, true);
  add("3.17m", "3.17", "AAP", function () {
    return multi("Which two statements about efficiency are true?",
      ["An n-squared algorithm is treated as reasonable time.", "A 2-to-the-n algorithm is unreasonable for large n."],
      ["Unreasonable and undecidable mean the same thing.", "A heuristic is guaranteed to find the best answer."],
      "Polynomial growth is the exam's reasonable-time idea. Exponential growth is not. Heuristics drop the guarantee.");
  }, true);
  add("4.1m", "4.1", "CSN", function () {
    return multi("Which two statements about the Internet are true?",
      ["Routers forward packets that carry addressing information.", "The Domain Name System translates a name into an address."],
      ["Every packet between two machines must use one fixed path.", "A protocol is a hardware cable."],
      "Paths can change. DNS is a lookup. A protocol is a rule, not a cable.");
  }, true);
  add("4.2m", "4.2", "CSN", function () {
    return multi("Which two designs add fault tolerance?",
      ["Two independent paths between the same cities.", "Resending a packet that never arrives."],
      ["Requiring every message to cross one shared cable.", "Removing extra routers to simplify the map."],
      "Redundancy and retry survive a fault. A single required cable does not.");
  }, true);
  add("5.6m", "5.6", "IOC", function () {
    return multi("Which two practices fit safe computing?",
      ["Use a long password that you do not reuse.", "Keep the private key secret and share only the public key."],
      ["Email a password so you have a backup.", "Send the private key to anyone who wants to write to you."],
      "Unique secrets and a private key that stays private are the core habits. Sharing either secret defeats them.");
  }, true);

  function passage() {
    var story = "Harbor is a free app a neighborhood uses to lend tools. A resident posts a drill, another resident requests it, and the app shows a pickup window. The builders trained a \"reliable borrower\" score on the first year of loans, which mostly came from one block of houses. The app stores each loan, the tool, and the block name. It can run with pictures compressed so they load on a slow connection, and the pictures are not restored exactly. Anyone can read the public posts. Direct messages are locked with the recipient's public key.";
    var questions = [
      mc(story + "\n\nWhich group is most likely to be scored unfairly?",
        "Residents of blocks that were scarce in the first year of loans",
        ["Residents whose tools weigh less", "Anyone who compresses a picture", "The routers that deliver the messages"],
        "The score learns the pattern in the early data. Blocks that were missing do not get a fair history."),
      mc(story + "\n\nThe tool photos are compressed so they load on a slow connection, and they are not restored exactly. Which description fits?",
        "Lossy compression, which also makes the app usable on a weaker connection",
        ["Lossless compression, because the app is free", "Encryption, because the file is smaller", "Overflow, because pixels are numbers"],
        "Discarding detail is lossy. Doing it so a slow connection can cope is also a digital-divide choice."),
      mc(story + "\n\nDirect messages are locked with the recipient's public key. Who can open one?",
        "Only the recipient, using the matching private key",
        ["Anyone, because the key is called public", "Only the sender, using the same public key", "The neighborhood, because the posts are public"],
        "A public key locks. The private key, which is not shared, opens."),
      mc(story + "\n\nWhich pair is a benefit and a harm of the same app?",
        "Neighbors share tools they already own, and a score can shut out a block that was missing from the training data",
        ["The app uses a list, and lists are slower than variables", "Compression helps photos, and compression is illegal", "Public posts help discovery, and public posts remove the need for a purpose"],
        "Name both effects. The lending is the purpose. The score can harm people who were not in the early data."),
      mc(story + "\n\nA resident asks for the drill and the app shows a pickup window. Which statement best describes that behavior?",
        "Input is the request. Output is the pickup window.",
        ["The pickup window is an input because the user reads it.", "The request is metadata, so it is not input.", "Purpose is the programming language the app uses."],
        "Input is what the user provides. Output is what the program shows back.")
    ];
    questions.forEach(function (q) {
      q.idea = "IOC";
      q.topic = "5.1";
      q.passage = true;
      q.passageTitle = "Harbor tool library";
      q.passageText = story;
      var prefix = story + "\n\n";
      if (q.stem.indexOf(prefix) === 0) q.stem = q.stem.slice(prefix.length);
    });
    return { title: "Harbor tool library", text: story, questions: questions };
  }

  var glossary = [
    ["bit", "A single yes-or-no value, usually written 0 or 1."],
    ["byte", "Eight bits. A common unit for file sizes."],
    ["overflow", "A result that needs more bits than the storage provides."],
    ["roundoff", "Error from storing a number with a limited number of bits."],
    ["lossless compression", "Shrinking data so the original bits can be restored."],
    ["lossy compression", "Shrinking data by discarding some information."],
    ["metadata", "Data about other data, such as a timestamp on a photo."],
    ["correlation", "Two measurements moving together. Not proof that one causes the other."],
    ["cleaning data", "Deciding how to handle missing, duplicate, or impossible values."],
    ["abstraction", "Hiding details behind a name so the caller can use the idea without rebuilding it."],
    ["algorithm", "A precise, finite sequence of steps that produces a result."],
    ["sequencing", "Doing steps in a stated order."],
    ["selection", "Choosing a branch with a condition."],
    ["iteration", "Repeating steps."],
    ["variable", "A name bound to a value that assignment can replace."],
    ["assignment", "Evaluating an expression and storing a copy in a variable."],
    ["list", "An ordered collection. On the exam, indexes start at 1."],
    ["index", "The position of an element. Exam lists use 1 for the first element."],
    ["string", "A sequence of characters."],
    ["Boolean", "A value that is only true or false."],
    ["MOD", "The remainder after division. 17 MOD 5 is 2."],
    ["procedure", "A named block you can call, optionally with parameters and a return value."],
    ["parameter", "The name a procedure uses for a value the caller passes in."],
    ["argument", "The actual value passed to a parameter."],
    ["library", "A reusable collection of procedures and documentation."],
    ["API", "The documented way to call a library: names, inputs, and outputs."],
    ["simulation", "A program that imitates a process so you can study a model of it."],
    ["heuristic", "A method that is good enough and faster, without a guarantee of the best result."],
    ["reasonable time", "Work that grows like a polynomial in the input size."],
    ["unreasonable time", "Work that grows so fast, such as exponentially, that large inputs are impractical."],
    ["undecidable", "No algorithm gives a correct yes or no for every input."],
    ["binary search", "Repeatedly halving a sorted list to find a value."],
    ["linear search", "Checking elements one by one until the value is found or the list ends."],
    ["traversal", "Visiting each element of a list."],
    ["packet", "A chunk of data plus the addressing information routers need."],
    ["protocol", "A shared rule for how computers format and exchange messages."],
    ["router", "A device that forwards packets toward their destination."],
    ["IP address", "A numerical address used to deliver packets to a machine."],
    ["DNS", "The system that turns a domain name into an address."],
    ["fault tolerance", "Continuing to work when a component fails."],
    ["redundancy", "Extra components or paths kept so a single failure is less damaging."],
    ["bandwidth", "The amount of data that can move in a given time."],
    ["parallel computing", "Doing independent pieces of work at the same time."],
    ["distributed computing", "Spreading work across multiple computers."],
    ["digital divide", "Unequal access to devices, connectivity, or the skills to use them."],
    ["bias", "A systematic favor or harm that can be baked into data or goals."],
    ["crowdsourcing", "Collecting work or data from a large number of people."],
    ["phishing", "A trick that asks you to reveal a secret by pretending to be trustworthy."],
    ["encryption", "Scrambling data so only someone with the right key can read it."],
    ["public key", "A key you can share, used to lock messages that your private key opens."],
    ["private key", "The key you keep secret in a public-key pair."],
    ["personally identifiable information", "Data that can be tied to a specific person."],
    ["creative commons", "A family of licenses that say how others may reuse a work."]
  ].map(function (pair) { return { term: pair[0], def: pair[1] }; });

  var exercises = [
    {
      id: "even",
      title: "Even test",
      prompt: "Write a procedure isEven(n) that returns true when n MOD 2 = 0, and a program that DISPLAYS isEven(4) then isEven(7).",
      starter: "PROCEDURE isEven(n)\n{\n  RETURN(n MOD 2 = 0)\n}\nDISPLAY(isEven(4))\nDISPLAY(isEven(7))\n",
      expect: "true false"
    },
    {
      id: "sum",
      title: "Sum a list",
      prompt: "Sum the 1-based list [3, 5, 7] with FOR EACH and DISPLAY the total.",
      starter: "nums \u2190 [3, 5, 7]\nsum \u2190 0\nFOR EACH item IN nums\n{\n  sum \u2190 sum + item\n}\nDISPLAY(sum)\n",
      expect: "15"
    },
    {
      id: "clamp",
      title: "Clamp at zero",
      prompt: "PROCEDURE clamp(n) returns 0 when n < 0 and otherwise returns n. DISPLAY clamp(-4) and clamp(6).",
      starter: "PROCEDURE clamp(n)\n{\n  IF (n < 0)\n  {\n    RETURN(0)\n  }\n  RETURN(n)\n}\nDISPLAY(clamp(-4))\nDISPLAY(clamp(6))\n",
      expect: "0 6"
    }
  ];

  var written = {
    prompt: "A student built a program that helps a club treasurer categorize expenses. The program stores amounts in a list, asks the user for a category, and uses a procedure that returns the total for that category. The procedure uses a loop and a selection. Describe, in your own words:",
    parts: [
      "The overall purpose and the input and output a user sees.",
      "How the list is used as a data abstraction.",
      "A procedure that uses a parameter, a loop, and a selection, and what it returns.",
      "Two calls that test the procedure, including the arguments, the expected result, and what a mismatch would tell you."
    ],
    sample: "PROCEDURE categoryTotal(amounts, categories, wanted)\n{\n  total \u2190 0\n  i \u2190 1\n  REPEAT LENGTH(amounts) TIMES\n  {\n    IF (categories[i] = wanted)\n    {\n      total \u2190 total + amounts[i]\n    }\n    i \u2190 i + 1\n  }\n  RETURN(total)\n}",
    model: [
      "Purpose: the treasurer enters expenses and categories and reads the total for one category. Input is the lists and the category name. Output is the number returned and displayed.",
      "The two lists keep every amount lined up with its category under one pair of names, so the procedure does not need a separate variable per expense.",
      "categoryTotal takes the lists and the wanted category. The loop visits each index. The IF adds the amount only when the category matches. RETURN hands back the total.",
      "Call categoryTotal([10, 4], [\"food\", \"dues\"], \"food\") and expect 10. Call it with \"dues\" and expect 4. If the first call returns 14, the selection is not filtering."
    ],
    rubric: [
      "Names a user and a purpose, not only a language.",
      "Explains what the list holds and why one name is better than many variables.",
      "Points to sequencing, selection, and iteration inside the procedure.",
      "Gives two specific tests, including an edge such as no matching category."
    ]
  };

  ["2.1d", "3.3c", "3.8c"].forEach(function (id) {
    gens.forEach(function (g) { if (g.id === id) g.numeric = true; });
  });

  var pdfRoot = "https://apcentral.collegeboard.org/media/pdf/";
  var finalParts = [
    { id: "q1", label: "Question 1" },
    { id: "q2a", label: "Question 2 part A" },
    { id: "q2b", label: "Question 2 part B" },
    { id: "q2c", label: "Question 2 part C" }
  ];
  var finalRubric = [
    { id: "video", label: "Video", max: 1, group: "Create submission" },
    { id: "requirements", label: "Program requirements", max: 1, group: "Create submission" },
    { id: "q1", label: "Question 1", max: 1, group: "Written response" },
    { id: "q2a", label: "Question 2 part A", max: 1, group: "Written response" },
    { id: "q2b", label: "Question 2 part B", max: 1, group: "Written response" },
    { id: "q2c", label: "Question 2 part C", max: 1, group: "Written response" }
  ];
  var finalSets = [
    { id: "2026", label: "2026", frq: pdfRoot + "ap26-frq-computer-science-principles.pdf", sg: pdfRoot + "ap26-sg-computer-science-principles.pdf" },
    { id: "2025-1", label: "2025 Set 1", frq: pdfRoot + "ap25-frq-computer-science-principles-set-1.pdf", sg: pdfRoot + "ap25-sg-computer-science-principles-set-1.pdf", cr: pdfRoot + "ap25-cr-report-computer-science-principles-set-1.pdf", dist: pdfRoot + "ap25-computer-science-principles-score-distributions.pdf" },
    { id: "2025-2", label: "2025 Set 2", frq: pdfRoot + "ap25-frq-computer-science-principles-set-2.pdf", sg: pdfRoot + "ap25-sg-computer-science-principles-set-2.pdf", cr: pdfRoot + "ap25-cr-report-computer-science-principles-set-2.pdf", dist: pdfRoot + "ap25-computer-science-principles-score-distributions.pdf" },
    { id: "2024-1", label: "2024 Set 1", frq: pdfRoot + "ap24-frq-csp-set-1.pdf", sg: pdfRoot + "ap24-sg-computer-science-principles-set-1.pdf", cr: pdfRoot + "ap24-cr-report-computer-science-principles-set-1.pdf", dist: pdfRoot + "ap24-computer-science-principles-score-distributions.pdf" },
    { id: "2024-2", label: "2024 Set 2", frq: pdfRoot + "ap24-frq-csp-set-2.pdf", sg: pdfRoot + "ap24-sg-computer-science-principles-set-2.pdf", cr: pdfRoot + "ap24-cr-report-computer-science-principles-set-2.pdf", dist: pdfRoot + "ap24-computer-science-principles-score-distributions.pdf" }
  ];
  var scoreDistribution = {
    year: 2025,
    n: 175935,
    mean: 2.86,
    shares: { 5: 10.7, 4: 19.9, 3: 31.1, 2: 21.4, 1: 16.9 },
    url: pdfRoot + "ap25-computer-science-principles-score-distributions.pdf"
  };

  function blankFinal(setId) {
    var answers = {};
    finalParts.forEach(function (part) { answers[part.id] = ""; });
    return { setId: setId, answers: answers, code: "", earned: {}, started: null, submitted: null };
  }
  function copySheet(sheet) {
    return JSON.parse(JSON.stringify(sheet));
  }
  function writeAnswer(sheet, partId, text) {
    if (!sheet || !sheet.answers || !Object.prototype.hasOwnProperty.call(sheet.answers, partId)) {
      throw new Error("Unknown written-response part");
    }
    var next = copySheet(sheet);
    next.answers[partId] = String(text);
    return next;
  }
  function markPoint(sheet, rowId, on) {
    var row = finalRubric.filter(function (item) { return item.id === rowId; })[0];
    if (!row) throw new Error("Unknown scoring row");
    var next = copySheet(sheet);
    next.earned[rowId] = !!on;
    return next;
  }
  function rubricTotal(earned) {
    var points = 0;
    var max = 0;
    finalRubric.forEach(function (row) {
      max += row.max;
      if (earned && earned[row.id]) points += row.max;
    });
    return { earned: points, max: max };
  }
  function bandFor(composite) {
    if (composite >= 75) return 5;
    if (composite >= 60) return 4;
    if (composite >= 45) return 3;
    if (composite >= 30) return 2;
    return 1;
  }
  function combinedScore(mcCorrect, earned) {
    if (!Number.isInteger(mcCorrect) || mcCorrect < 0 || mcCorrect > 70) throw new Error("Section I score out of range");
    var rubric = rubricTotal(earned);
    var composite = mcCorrect + rubric.earned * 5;
    var shares = scoreDistribution.shares;
    return {
      mc: mcCorrect,
      rubricEarned: rubric.earned,
      rubricMax: rubric.max,
      composite: composite,
      band: bandFor(composite),
      basis: "Estimate, not an official score. Section I contributes the number correct out of 70. Each of the 6 scoring-guideline points contributes 5, so the Create portion is 30 and the composite runs from 0 to 100. The study bands start at 75, 60, 45, and 30. College Board does not publish those cut scores. In May " + scoreDistribution.year + ", " + shares[5] + "% of " + scoreDistribution.n.toLocaleString("en-US") + " students scored 5, " + shares[4] + "% scored 4, " + shares[3] + "% scored 3, " + shares[2] + "% scored 2, and " + shares[1] + "% scored 1."
    };
  }

  return {
    ideas: ideas,
    topics: topics,
    generators: gens,
    glossary: glossary,
    exercises: exercises,
    written: written,
    passage: passage,
    finalMinutes: 60,
    finalParts: finalParts,
    finalRubric: finalRubric,
    finalSets: finalSets,
    scoreDistribution: scoreDistribution,
    blankFinal: blankFinal,
    writeAnswer: writeAnswer,
    markPoint: markPoint,
    rubricTotal: rubricTotal,
    combinedScore: combinedScore,
    examLinks: {
      info: "https://apcentral.collegeboard.org/courses/ap-computer-science-principles/exam",
      released: "https://apcentral.collegeboard.org/courses/ap-computer-science-principles/exam/past-exam-questions",
      ced: "https://apcentral.collegeboard.org/media/pdf/ap-computer-science-principles-course-and-exam-description.pdf"
    },
    storageKey: "aiu.ap-csp.v1"
  };
});
