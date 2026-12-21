function check(state) {
	if (state.outer) {
		if (state.inner) {
			void (state.last = "assigned");
		}
	}
	if (state.outer)
		if (state.inner)
			state.first ? console.log("first") : console.log("second");
	if (state.outer) {
		if (state.inner) {
			(function () {
				console.log("run");
				console.log("both");
			})();
		}
	}
	console.log(state.last);
}
check({ outer: true, inner: false, first: true });
check({ outer: true, inner: true, first: true });
check({ outer: true, inner: true, first: false });
