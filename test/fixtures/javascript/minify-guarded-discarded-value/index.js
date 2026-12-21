var last;
function assign(done) {
	if (done) return;
	void (last = "assigned");
}
function choose(done, first) {
	if (done) return;
	void (first ? assign() : console.log("second"));
}
function fallback(ready, cached) {
	if (!ready) return;
	void (cached || console.log("stored"));
}
assign(true);
console.log(last);
choose(true, true);
console.log(last);
choose(false, true);
console.log(last);
choose(false, false);
fallback(false, false);
fallback(true, false);
(function () {
	if (last) return;
	void (last === 0 ? console.log("second") : assign());
})();
(function () {
	if (last) return;
	(function () {
		last = "stored";
	})();
})();
console.log(last);
