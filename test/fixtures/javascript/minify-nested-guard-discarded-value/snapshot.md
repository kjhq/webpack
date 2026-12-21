## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] )[20,21] {[22,23] if[25,27] ([28,29] name[29,34] .[34,35] name[35,40] )[40,41] {[42,43] if[46,48] ([49,50] name[50,55] .[55,56] name[56,61] )[61,62] {[63,64] void[68,72] ([73,74] name[74,79] .[79,80] name[80,84] =[85,86] string[87,97|88,96]="assigned" )[97,98] ;[98,99] }[102,103] }[105,106] if[108,110] ([111,112] name[112,117] .[117,118] name[118,123] )[123,124] if[127,129] ([130,131] name[131,136] .[136,137] name[137,142] )[142,143] name[147,152] .[152,153] name[153,158] ?[159,160] name[161,168] .[168,169] name[169,172] ([172,173] string[173,180|174,179]="first" )[180,181] :[182,183] name[184,191] .[191,192] name[192,195] ([195,196] string[196,204|197,203]="second" )[204,205] ;[205,206] if[208,210] ([211,212] name[212,217] .[217,218] name[218,223] )[223,224] {[225,226] if[229,231] ([232,233] name[233,238] .[238,239] name[239,244] )[244,245] {[246,247] ([251,252] function[252,260] ([261,262] )[262,263] {[264,265] name[270,277] .[277,278] name[278,281] ([281,282] string[282,287|283,286]="run" )[287,288] ;[288,289] name[294,301] .[301,302] name[302,305] ([305,306] string[306,312|307,311]="both" )[312,313] ;[313,314] }[318,319] )[319,320] ([320,321] )[321,322] ;[322,323] }[326,327] }[329,330] name[332,339] .[339,340] name[340,343] ([343,344] name[344,349] .[349,350] name[350,354] )[354,355] ;[355,356] }[357,358] name[359,364] ([364,365] {[365,366] name[367,372] :[372,373] true[374,378] ,[378,379] name[380,385] :[385,386] false[387,392] ,[392,393] name[394,399] :[399,400] true[401,405] }[406,407] )[407,408] ;[408,409] name[410,415] ([415,416] {[416,417] name[418,423] :[423,424] true[425,429] ,[429,430] name[431,436] :[436,437] true[438,442] ,[442,443] name[444,449] :[449,450] true[451,455] }[456,457] )[457,458] ;[458,459] name[460,465] ([465,466] {[466,467] name[468,473] :[473,474] true[475,479] ,[479,480] name[481,486] :[486,487] true[488,492] ,[492,493] name[494,499] :[499,500] false[501,506] }[507,508] )[508,509] ;[509,510] end=511
```

## parses: tree

```
Program[0,511] sourceType="module"
  body[0]: FunctionDeclaration[0,358]
    id: Identifier[9,14] name="check"
    params: Identifier[15,20] name="state"
    body: BlockStatement[22,358]
      body[0]: IfStatement[25,106]
        test: MemberExpression[29,40]
          object: Identifier[29,34] name="state"
          property: Identifier[35,40] name="outer"
        consequent: BlockStatement[42,106]
          body: IfStatement[46,103]
            test: MemberExpression[50,61]
              object: Identifier[50,55] name="state"
              property: Identifier[56,61] name="inner"
            consequent: BlockStatement[63,103]
              body: ExpressionStatement[68,99]
                expression: UnaryExpression[68,98] prefix operator="void"
                  argument: AssignmentExpression[74,97] operator="="
                    left: MemberExpression[74,84]
                      object: Identifier[74,79] name="state"
                      property: Identifier[80,84] name="last"
                    right: Literal[87,97] value="assigned" raw="\"assigned\""
      body[1]: IfStatement[108,206]
        test: MemberExpression[112,123]
          object: Identifier[112,117] name="state"
          property: Identifier[118,123] name="outer"
        consequent: IfStatement[127,206]
          test: MemberExpression[131,142]
            object: Identifier[131,136] name="state"
            property: Identifier[137,142] name="inner"
          consequent: ExpressionStatement[147,206]
            expression: ConditionalExpression[147,205]
              test: MemberExpression[147,158]
                object: Identifier[147,152] name="state"
                property: Identifier[153,158] name="first"
              consequent: CallExpression[161,181]
                callee: MemberExpression[161,172]
                  object: Identifier[161,168] name="console"
                  property: Identifier[169,172] name="log"
                arguments: Literal[173,180] value="first" raw="\"first\""
              alternate: CallExpression[184,205]
                callee: MemberExpression[184,195]
                  object: Identifier[184,191] name="console"
                  property: Identifier[192,195] name="log"
                arguments: Literal[196,204] value="second" raw="\"second\""
      body[2]: IfStatement[208,330]
        test: MemberExpression[212,223]
          object: Identifier[212,217] name="state"
          property: Identifier[218,223] name="outer"
        consequent: BlockStatement[225,330]
          body: IfStatement[229,327]
            test: MemberExpression[233,244]
              object: Identifier[233,238] name="state"
              property: Identifier[239,244] name="inner"
            consequent: BlockStatement[246,327]
              body: ExpressionStatement[251,323]
                expression: CallExpression[251,322]
                  callee: FunctionExpression[252,319]
                    body: BlockStatement[264,319]
                      body[0]: ExpressionStatement[270,289]
                        expression: CallExpression[270,288]
                          callee: MemberExpression[270,281]
                            object: Identifier[270,277] name="console"
                            property: Identifier[278,281] name="log"
                          arguments: Literal[282,287] value="run" raw="\"run\""
                      body[1]: ExpressionStatement[294,314]
                        expression: CallExpression[294,313]
                          callee: MemberExpression[294,305]
                            object: Identifier[294,301] name="console"
                            property: Identifier[302,305] name="log"
                          arguments: Literal[306,312] value="both" raw="\"both\""
      body[3]: ExpressionStatement[332,356]
        expression: CallExpression[332,355]
          callee: MemberExpression[332,343]
            object: Identifier[332,339] name="console"
            property: Identifier[340,343] name="log"
          arguments: MemberExpression[344,354]
            object: Identifier[344,349] name="state"
            property: Identifier[350,354] name="last"
  body[1]: ExpressionStatement[359,409]
    expression: CallExpression[359,408]
      callee: Identifier[359,364] name="check"
      arguments: ObjectExpression[365,407]
        properties[0]: Property[367,378] kind="init"
          key: Identifier[367,372] name="outer"
          value: Literal[374,378] value=true raw="true"
        properties[1]: Property[380,392] kind="init"
          key: Identifier[380,385] name="inner"
          value: Literal[387,392] value=false raw="false"
        properties[2]: Property[394,405] kind="init"
          key: Identifier[394,399] name="first"
          value: Literal[401,405] value=true raw="true"
  body[2]: ExpressionStatement[410,459]
    expression: CallExpression[410,458]
      callee: Identifier[410,415] name="check"
      arguments: ObjectExpression[416,457]
        properties[0]: Property[418,429] kind="init"
          key: Identifier[418,423] name="outer"
          value: Literal[425,429] value=true raw="true"
        properties[1]: Property[431,442] kind="init"
          key: Identifier[431,436] name="inner"
          value: Literal[438,442] value=true raw="true"
        properties[2]: Property[444,455] kind="init"
          key: Identifier[444,449] name="first"
          value: Literal[451,455] value=true raw="true"
  body[3]: ExpressionStatement[460,510]
    expression: CallExpression[460,509]
      callee: Identifier[460,465] name="check"
      arguments: ObjectExpression[466,508]
        properties[0]: Property[468,479] kind="init"
          key: Identifier[468,473] name="outer"
          value: Literal[475,479] value=true raw="true"
        properties[1]: Property[481,492] kind="init"
          key: Identifier[481,486] name="inner"
          value: Literal[488,492] value=true raw="true"
        properties[2]: Property[494,506] kind="init"
          key: Identifier[494,499] name="first"
          value: Literal[501,506] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function check(state) {
  if (state.outer) {
    if (state.inner) {
      void (state.last = "assigned");
    }
  }
  if (state.outer) if (state.inner) state.first ? console.log(
    "first"
  ) : console.log("second");
  if (state.outer) {
    if (state.inner) {
      (
        function () {
          console.log("run");
          console.log("both");
        }
      )();
    }
  }
  console.log(state.last);
}
check({ outer: true, inner: false, first: true });
check({ outer: true, inner: true, first: true });
check({ outer: true, inner: true, first: false });
```

## prints {"mode":"minify"}: code

```
function check(state){if(state.outer){if(state.inner){void(state.last="assigned")}}if(state.outer)if(state.inner)state.first?console.log("first"):console.log("second");if(state.outer){if(state.inner){(function(){console.log("run");console.log("both")})()}}console.log(state.last)}check({outer:true,inner:false,first:true});check({outer:true,inner:true,first:true});check({outer:true,inner:true,first:false});
```

## prints {"mode":"minify","compress":{"passes":2}}: code

```
function check(t){if(t.outer&&t.inner)t.last="assigned";if(t.outer&&t.inner)t.first?console.log("first"):console.log("second");if(t.outer&&t.inner)console.log("run"),console.log("both");console.log(t.last)}check({outer:!0,inner:!1,first:!0}),check({outer:!0,inner:!0,first:!0}),check({outer:!0,inner:!0,first:!1});
```

## prints {"mode":"copy"}: code

```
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

```
