## tokenizes: tokens

```
var[0,3] name[4,8] ;[8,9] function[10,18] name[19,25] ([25,26] name[26,30] )[30,31] {[32,33] if[35,37] ([38,39] name[39,43] )[43,44] return[45,51] ;[51,52] void[54,58] ([59,60] name[60,64] =[65,66] string[67,77|68,76]="assigned" )[77,78] ;[78,79] }[80,81] function[82,90] name[91,97] ([97,98] name[98,102] ,[102,103] name[104,109] )[109,110] {[111,112] if[114,116] ([117,118] name[118,122] )[122,123] return[124,130] ;[130,131] void[133,137] ([138,139] name[139,144] ?[145,146] name[147,153] ([153,154] )[154,155] :[156,157] name[158,165] .[165,166] name[166,169] ([169,170] string[170,178|171,177]="second" )[178,179] )[179,180] ;[180,181] }[182,183] function[184,192] name[193,201] ([201,202] name[202,207] ,[207,208] name[209,215] )[215,216] {[217,218] if[220,222] ([223,224] !/~[224,225] name[225,230] )[230,231] return[232,238] ;[238,239] void[241,245] ([246,247] name[247,253] ||[254,256] name[257,264] .[264,265] name[265,268] ([268,269] string[269,277|270,276]="stored" )[277,278] )[278,279] ;[279,280] }[281,282] name[283,289] ([289,290] true[290,294] )[294,295] ;[295,296] name[297,304] .[304,305] name[305,308] ([308,309] name[309,313] )[313,314] ;[314,315] name[316,322] ([322,323] true[323,327] ,[327,328] true[329,333] )[333,334] ;[334,335] name[336,343] .[343,344] name[344,347] ([347,348] name[348,352] )[352,353] ;[353,354] name[355,361] ([361,362] false[362,367] ,[367,368] true[369,373] )[373,374] ;[374,375] name[376,383] .[383,384] name[384,387] ([387,388] name[388,392] )[392,393] ;[393,394] name[395,401] ([401,402] false[402,407] ,[407,408] false[409,414] )[414,415] ;[415,416] name[417,425] ([425,426] false[426,431] ,[431,432] false[433,438] )[438,439] ;[439,440] name[441,449] ([449,450] true[450,454] ,[454,455] false[456,461] )[461,462] ;[462,463] ([464,465] function[465,473] ([474,475] )[475,476] {[477,478] if[480,482] ([483,484] name[484,488] )[488,489] return[490,496] ;[496,497] void[499,503] ([504,505] name[505,509] ==/!=/===/!==[510,513] num[514,515] ?[516,517] name[518,525] .[525,526] name[526,529] ([529,530] string[530,538|531,537]="second" )[538,539] :[540,541] name[542,548] ([548,549] )[549,550] )[550,551] ;[551,552] }[553,554] )[554,555] ([555,556] )[556,557] ;[557,558] ([559,560] function[560,568] ([569,570] )[570,571] {[572,573] if[575,577] ([578,579] name[579,583] )[583,584] return[585,591] ;[591,592] ([594,595] function[595,603] ([604,605] )[605,606] {[607,608] name[611,615] =[616,617] string[618,626|619,625]="stored" ;[626,627] }[629,630] )[630,631] ([631,632] )[632,633] ;[633,634] }[635,636] )[636,637] ([637,638] )[638,639] ;[639,640] name[641,648] .[648,649] name[649,652] ([652,653] name[653,657] )[657,658] ;[658,659] end=660
```

## parses: tree

```
Program[0,660] sourceType="module"
  body[0]: VariableDeclaration[0,9] kind="var"
    declarations: VariableDeclarator[4,8]
      id: Identifier[4,8] name="last"
  body[1]: FunctionDeclaration[10,81]
    id: Identifier[19,25] name="assign"
    params: Identifier[26,30] name="done"
    body: BlockStatement[32,81]
      body[0]: IfStatement[35,52]
        test: Identifier[39,43] name="done"
        consequent: ReturnStatement[45,52]
      body[1]: ExpressionStatement[54,79]
        expression: UnaryExpression[54,78] prefix operator="void"
          argument: AssignmentExpression[60,77] operator="="
            left: Identifier[60,64] name="last"
            right: Literal[67,77] value="assigned" raw="\"assigned\""
  body[2]: FunctionDeclaration[82,183]
    id: Identifier[91,97] name="choose"
    params[0]: Identifier[98,102] name="done"
    params[1]: Identifier[104,109] name="first"
    body: BlockStatement[111,183]
      body[0]: IfStatement[114,131]
        test: Identifier[118,122] name="done"
        consequent: ReturnStatement[124,131]
      body[1]: ExpressionStatement[133,181]
        expression: UnaryExpression[133,180] prefix operator="void"
          argument: ConditionalExpression[139,179]
            test: Identifier[139,144] name="first"
            consequent: CallExpression[147,155]
              callee: Identifier[147,153] name="assign"
            alternate: CallExpression[158,179]
              callee: MemberExpression[158,169]
                object: Identifier[158,165] name="console"
                property: Identifier[166,169] name="log"
              arguments: Literal[170,178] value="second" raw="\"second\""
  body[3]: FunctionDeclaration[184,282]
    id: Identifier[193,201] name="fallback"
    params[0]: Identifier[202,207] name="ready"
    params[1]: Identifier[209,215] name="cached"
    body: BlockStatement[217,282]
      body[0]: IfStatement[220,239]
        test: UnaryExpression[224,230] prefix operator="!"
          argument: Identifier[225,230] name="ready"
        consequent: ReturnStatement[232,239]
      body[1]: ExpressionStatement[241,280]
        expression: UnaryExpression[241,279] prefix operator="void"
          argument: LogicalExpression[247,278] operator="||"
            left: Identifier[247,253] name="cached"
            right: CallExpression[257,278]
              callee: MemberExpression[257,268]
                object: Identifier[257,264] name="console"
                property: Identifier[265,268] name="log"
              arguments: Literal[269,277] value="stored" raw="\"stored\""
  body[4]: ExpressionStatement[283,296]
    expression: CallExpression[283,295]
      callee: Identifier[283,289] name="assign"
      arguments: Literal[290,294] value=true raw="true"
  body[5]: ExpressionStatement[297,315]
    expression: CallExpression[297,314]
      callee: MemberExpression[297,308]
        object: Identifier[297,304] name="console"
        property: Identifier[305,308] name="log"
      arguments: Identifier[309,313] name="last"
  body[6]: ExpressionStatement[316,335]
    expression: CallExpression[316,334]
      callee: Identifier[316,322] name="choose"
      arguments[0]: Literal[323,327] value=true raw="true"
      arguments[1]: Literal[329,333] value=true raw="true"
  body[7]: ExpressionStatement[336,354]
    expression: CallExpression[336,353]
      callee: MemberExpression[336,347]
        object: Identifier[336,343] name="console"
        property: Identifier[344,347] name="log"
      arguments: Identifier[348,352] name="last"
  body[8]: ExpressionStatement[355,375]
    expression: CallExpression[355,374]
      callee: Identifier[355,361] name="choose"
      arguments[0]: Literal[362,367] value=false raw="false"
      arguments[1]: Literal[369,373] value=true raw="true"
  body[9]: ExpressionStatement[376,394]
    expression: CallExpression[376,393]
      callee: MemberExpression[376,387]
        object: Identifier[376,383] name="console"
        property: Identifier[384,387] name="log"
      arguments: Identifier[388,392] name="last"
  body[10]: ExpressionStatement[395,416]
    expression: CallExpression[395,415]
      callee: Identifier[395,401] name="choose"
      arguments[0]: Literal[402,407] value=false raw="false"
      arguments[1]: Literal[409,414] value=false raw="false"
  body[11]: ExpressionStatement[417,440]
    expression: CallExpression[417,439]
      callee: Identifier[417,425] name="fallback"
      arguments[0]: Literal[426,431] value=false raw="false"
      arguments[1]: Literal[433,438] value=false raw="false"
  body[12]: ExpressionStatement[441,463]
    expression: CallExpression[441,462]
      callee: Identifier[441,449] name="fallback"
      arguments[0]: Literal[450,454] value=true raw="true"
      arguments[1]: Literal[456,461] value=false raw="false"
  body[13]: ExpressionStatement[464,558]
    expression: CallExpression[464,557]
      callee: FunctionExpression[465,554]
        body: BlockStatement[477,554]
          body[0]: IfStatement[480,497]
            test: Identifier[484,488] name="last"
            consequent: ReturnStatement[490,497]
          body[1]: ExpressionStatement[499,552]
            expression: UnaryExpression[499,551] prefix operator="void"
              argument: ConditionalExpression[505,550]
                test: BinaryExpression[505,515] operator="==="
                  left: Identifier[505,509] name="last"
                  right: Literal[514,515] value=0 raw="0"
                consequent: CallExpression[518,539]
                  callee: MemberExpression[518,529]
                    object: Identifier[518,525] name="console"
                    property: Identifier[526,529] name="log"
                  arguments: Literal[530,538] value="second" raw="\"second\""
                alternate: CallExpression[542,550]
                  callee: Identifier[542,548] name="assign"
  body[14]: ExpressionStatement[559,640]
    expression: CallExpression[559,639]
      callee: FunctionExpression[560,636]
        body: BlockStatement[572,636]
          body[0]: IfStatement[575,592]
            test: Identifier[579,583] name="last"
            consequent: ReturnStatement[585,592]
          body[1]: ExpressionStatement[594,634]
            expression: CallExpression[594,633]
              callee: FunctionExpression[595,630]
                body: BlockStatement[607,630]
                  body: ExpressionStatement[611,627]
                    expression: AssignmentExpression[611,626] operator="="
                      left: Identifier[611,615] name="last"
                      right: Literal[618,626] value="stored" raw="\"stored\""
  body[15]: ExpressionStatement[641,659]
    expression: CallExpression[641,658]
      callee: MemberExpression[641,652]
        object: Identifier[641,648] name="console"
        property: Identifier[649,652] name="log"
      arguments: Identifier[653,657] name="last"
```

## prints {"mode":"beautify"}: code

```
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
(
  function () {
    if (last) return;
    void (last === 0 ? console.log("second") : assign());
  }
)();
(
  function () {
    if (last) return;
    (
      function () {
        last = "stored";
      }
    )();
  }
)();
console.log(last);
```

## prints {"mode":"minify"}: code

```
var last;function assign(done){if(done)return;void(last="assigned")}function choose(done,first){if(done)return;void(first?assign():console.log("second"))}function fallback(ready,cached){if(!ready)return;void(cached||console.log("stored"))}assign(true);console.log(last);choose(true,true);console.log(last);choose(false,true);console.log(last);choose(false,false);fallback(false,false);fallback(true,false);(function(){if(last)return;void(last===0?console.log("second"):assign())})();(function(){if(last)return;(function(){last="stored"})()})();console.log(last);
```

## prints {"mode":"minify","compress":{"passes":2}}: code

```
var last;function assign(o){o||(last="assigned")}function choose(o,s){o||(s?assign():console.log("second"))}function fallback(o,s){o&&(s||console.log("stored"))}assign(!0),console.log(last),choose(!0,!0),console.log(last),choose(!1,!0),console.log(last),choose(!1,!1),fallback(!1,!1),fallback(!0,!1),last||(last===0?console.log("second"):assign()),last||(last="stored"),console.log(last);
```

## prints {"mode":"copy"}: code

```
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

```
