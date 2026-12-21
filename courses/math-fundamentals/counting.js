/* Endless counting generators for Math Fundamentals only.
   Each type returns a scenario problem with a whole-number answer. */
(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.COUNTGEN = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function randInt(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); }
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
  function fact(n) {
    var v = 1;
    for (var i = 2; i <= n; i++) v *= i;
    return v;
  }
  function perm(n, k) {
    var v = 1;
    for (var i = 0; i < k; i++) v *= (n - i);
    return v;
  }
  function comb(n, k) {
    if (k < 0 || k > n) return 0;
    k = Math.min(k, n - k);
    var v = 1;
    for (var i = 1; i <= k; i++) v = v * (n - k + i) / i;
    return Math.round(v);
  }
  function checkInt(answer) {
    var want = Number(answer);
    return function (raw) {
      if (raw == null) return false;
      var s = String(raw).trim().replace(/,/g, "");
      if (!s) return false;
      if (!/^[+-]?\d+(\.\d+)?$/.test(s)) return false;
      var got = Number(s);
      return Number.isFinite(got) && Math.abs(got - want) < 1e-9;
    };
  }
  function problem(key, prompt, tex, answer) {
    var n = Math.round(answer);
    return {
      key: key,
      prompt: prompt,
      tex: tex,
      submit: String(n),
      reveal: String(n),
      check: checkInt(n)
    };
  }
  function different(make) {
    var last = null;
    return function () {
      var made, guard = 0;
      do { made = make(); guard++; }
      while (made.key === last && guard < 40);
      last = made.key;
      return made;
    };
  }
  function wrap(id, title, help, next) {
    return { id: id, subject: "Counting", title: title, help: help, next: next };
  }

  var principle = different(function () {
    var kind = randInt(0, 3);
    if (kind === 0) {
      var shirts = randInt(3, 6), pants = randInt(2, 5), shoes = randInt(2, 4);
      var outfits = shirts * pants * shoes;
      return problem(
        "outfit-" + shirts + "-" + pants + "-" + shoes,
        "A student has " + shirts + " shirts, " + pants + " pairs of pants, and " + shoes + " pairs of shoes. How many outfits use one shirt, one pair of pants, and one pair of shoes?",
        shirts + "\\times " + pants + "\\times " + shoes,
        outfits
      );
    }
    if (kind === 1) {
      var digits = pick([3, 4]);
      var pins = Math.pow(10, digits);
      return problem(
        "pin-" + digits,
        "A lock uses a " + digits + "-digit PIN. Each digit can be 0 through 9, and digits may repeat. How many PINs are possible?",
        "10^{" + digits + "}",
        pins
      );
    }
    if (kind === 2) {
      var mains = randInt(4, 7), sides = randInt(3, 5), drinks = randInt(3, 6);
      return problem(
        "menu-" + mains + "-" + sides + "-" + drinks,
        "A lunch menu has " + mains + " mains, " + sides + " sides, and " + drinks + " drinks. How many meals include one main, one side, and one drink?",
        mains + "\\times " + sides + "\\times " + drinks,
        mains * sides * drinks
      );
    }
    var pair = pick([[2, 1], [2, 2], [1, 2], [1, 3]]);
    var letters = pair[0], nums = pair[1];
    var codes = Math.pow(26, letters) * Math.pow(10, nums);
    return problem(
      "code-" + letters + "-" + nums,
      "A code has " + letters + " letter" + (letters === 1 ? "" : "s") + " followed by " + nums + " digit" + (nums === 1 ? "" : "s") + ". Letters and digits may repeat. How many codes are possible?",
      "26^{" + letters + "}\\times 10^{" + nums + "}",
      codes
    );
  });

  var permutations = different(function () {
    var kind = randInt(0, 2);
    if (kind === 0) {
      var n = randInt(5, 8);
      return problem(
        "row-" + n,
        "In how many orders can " + n + " different books be arranged on a shelf?",
        String(n) + "!",
        fact(n)
      );
    }
    if (kind === 1) {
      var runners = randInt(6, 12);
      return problem(
        "podium-" + runners,
        "A race has " + runners + " runners. How many ways can gold, silver, and bronze be awarded?",
        "P(" + runners + ",3)",
        perm(runners, 3)
      );
    }
    var people = randInt(6, 11);
    return problem(
      "officers-" + people,
      "A club has " + people + " members. How many ways can it choose a president, a secretary, and a treasurer if no one holds two offices?",
      "P(" + people + ",3)",
      perm(people, 3)
    );
  });

  var combinations = different(function () {
    var kind = randInt(0, 2);
    if (kind === 0) {
      var n = randInt(8, 14), k = randInt(3, 5);
      return problem(
        "committee-" + n + "-" + k,
        "A committee of " + k + " people is chosen from " + n + " candidates. How many different committees are possible?",
        "\\binom{" + n + "}{" + k + "}",
        comb(n, k)
      );
    }
    if (kind === 1) {
      var players = randInt(9, 15), team = randInt(3, 5);
      return problem(
        "team-" + players + "-" + team,
        "A coach chooses a starting team of " + team + " players from " + players + " players. The order of selection does not matter. How many teams are possible?",
        "\\binom{" + players + "}{" + team + "}",
        comb(players, team)
      );
    }
    var toppings = randInt(7, 12), choose = randInt(2, 4);
    return problem(
      "toppings-" + toppings + "-" + choose,
      "A pizza shop has " + toppings + " toppings. How many ways can a customer choose " + choose + " different toppings?",
      "\\binom{" + toppings + "}{" + choose + "}",
      comb(toppings, choose)
    );
  });

  var mixed = different(function () {
    var orderMatters = Math.random() < 0.5;
    if (orderMatters) {
      var kind = randInt(0, 1);
      if (kind === 0) {
        var n = randInt(7, 12);
        return problem(
          "mixed-podium-" + n,
          "In a talent show with " + n + " contestants, how many ways can first, second, and third place be awarded?",
          "P(" + n + ",3)",
          perm(n, 3)
        );
      }
      var club = randInt(7, 11);
      return problem(
        "mixed-roles-" + club,
        "A debate club has " + club + " members. How many ways can it fill the distinct roles of captain and co-captain?",
        "P(" + club + ",2)",
        perm(club, 2)
      );
    }
    var size = randInt(8, 13), take = randInt(3, 4);
    if (Math.random() < 0.5) {
      return problem(
        "mixed-committee-" + size + "-" + take,
        "A school chooses " + take + " students from " + size + " volunteers to serve on an unordered committee. How many committees are possible?",
        "\\binom{" + size + "}{" + take + "}",
        comb(size, take)
      );
    }
    return problem(
      "mixed-team-" + size + "-" + take,
      "A coach needs " + take + " players from " + size + " players for a team with no assigned positions. How many teams are possible?",
      "\\binom{" + size + "}{" + take + "}",
      comb(size, take)
    );
  });

  var WORDS = [
    { word: "LEVEL", answer: 30 },
    { word: "BANANA", answer: 60 },
    { word: "PEPPER", answer: 60 },
    { word: "COFFEE", answer: 180 },
    { word: "ALABAMA", answer: 210 },
    { word: "HAWAII", answer: 180 },
    { word: "TENNESSEE", answer: 3780 },
    { word: "MISSISSIPPI", answer: 34650 }
  ];

  var restrictions = different(function () {
    var kind = randInt(0, 2);
    if (kind === 0) {
      var item = pick(WORDS);
      return problem(
        "word-" + item.word,
        "How many distinct arrangements are there of the letters in " + item.word + "?",
        "\\text{" + item.word + "}",
        item.answer
      );
    }
    if (kind === 1) {
      var len = pick([3, 4]);
      return problem(
        "norepeat-" + len,
        "How many " + len + "-digit codes can be made from the digits 0 through 9 if no digit may be repeated?",
        "P(10," + len + ")",
        perm(10, len)
      );
    }
    var first = randInt(1, 9);
    var rest = pick([2, 3]);
    var totalLen = rest + 1;
    var count = perm(9, rest);
    return problem(
      "fixed-" + first + "-" + totalLen,
      "A " + totalLen + "-digit code must start with " + first + ", and no digit may be repeated. How many such codes are possible?",
      "P(9," + rest + ")",
      count
    );
  });

  var multistep = different(function () {
    if (Math.random() < 0.55) {
      var men = randInt(6, 9), women = randInt(5, 8);
      var takeM = randInt(2, 3), takeW = randInt(2, 3);
      var answer = comb(men, takeM) * comb(women, takeW);
      return problem(
        "groups-" + men + "-" + takeM + "-" + women + "-" + takeW,
        "A committee needs " + takeM + " students from " + men + " juniors and " + takeW + " students from " + women + " seniors. How many committees are possible?",
        "\\binom{" + men + "}{" + takeM + "}\\binom{" + women + "}{" + takeW + "}",
        answer
      );
    }
    var total = randInt(9, 12), womenOn = randInt(3, 5), size = randInt(3, 4);
    var menOnly = total - womenOn;
    var atLeast = comb(total, size) - comb(menOnly, size);
    return problem(
      "atleast-" + total + "-" + womenOn + "-" + size,
      "A club has " + total + " members, including " + womenOn + " women. How many committees of " + size + " include at least one woman?",
      "\\binom{" + total + "}{" + size + "}-\\binom{" + menOnly + "}{" + size + "}",
      atLeast
    );
  });

  var types = [
    wrap("count-principle", "Fundamental counting principle", "Enter a whole number.", principle),
    wrap("count-perm", "Permutations: order matters", "Enter a whole number.", permutations),
    wrap("count-comb", "Combinations: order does not matter", "Enter a whole number.", combinations),
    wrap("count-perm-vs-comb", "Permutations vs. combinations", "Decide whether order matters, then enter a whole number.", mixed),
    wrap("count-restrict", "Arrangements with restrictions", "Enter a whole number.", restrictions),
    wrap("count-multistep", "Multi-step counting", "Enter a whole number.", multistep)
  ];

  return { types: types };
});
