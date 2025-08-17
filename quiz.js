const allQuestions = [
 
  { language: "HTML", question: "What does HTML stand for?", options: ["Hyper Text Markup Language","High Text Machine Language","Hyper Tabular Markup Language","None"], answer: "Hyper Text Markup Language" },
  { language: "HTML", question: "Which tag is used for inserting the largest heading?", options: ["<h1>","<head>","<heading>","<h6>"], answer: "<h1>" },
  { language: "HTML", question: "What does the <a> tag define?", options: ["A paragraph","An anchor/ link","An article","An audio element"], answer: "An anchor/ link" },
  { language: "HTML", question: "Which attribute is used to specify an image's URL?", options: ["src","href","link","url"], answer: "src" },
  { language: "HTML", question: "Which tag is used to create a numbered list?", options: ["<ol>","<ul>","<list>","<nl>"], answer: "<ol>" },
  { language: "HTML", question: "How do you define a table row?", options: ["<tr>","<td>","<table>","<row>"], answer: "<tr>" },
  { language: "HTML", question: "Which tag is used to define a division or section?", options: ["<div>","<section>","<span>","<container>"], answer: "<div>" },
  { language: "HTML", question: "What is the correct HTML element for playing video?", options: ["<video>","<media>","<movie>","<clip>"], answer: "<video>" },
  { language: "HTML", question: "Which tag is used to embed JavaScript code?", options: ["<script>","<js>","<scripting>","<code>"], answer: "<script>" },
  { language: "HTML", question: "How do you make a checkbox in HTML?", options: ["<input type=\"checkbox\">","<checkbox>","<input checkbox>","<check>"], answer: "<input type=\"checkbox\">" },
  { language: "HTML", question: "What purpose does the <base> tag serve?", options: ["Defines base URL for relative links", "Sets base font size", "Defines base color", "None"], answer: "Defines base URL for relative links" },
  { language: "HTML", question: "Which attribute enables HTML5 validation?", options: ["novalidate", "validate", "required", "formvalidate"], answer: "required" },
  { language: "HTML", question: "What is the semantic element for site navigation?", options: ["<nav>", "<navigation>", "<menu>", "<site>"], answer: "<nav>" },
  { language: "HTML", question: "Which input type allows selecting dates?", options: ["date", "datetime", "calendar", "timestamp"], answer: "date" },
  { language: "HTML", question: "What does the srcset attribute in <img> do?", options: ["Provides responsive images", "Sets image alt text", "Defines source format", "None"], answer: "Provides responsive images" },
  { language: "HTML", question: "Which tag is used for embedded SVG?", options: ["<svg>", "<vector>", "<canvas>", "<graphic>"], answer: "<svg>" },
  { language: "HTML", question: "What does ARIA stand for?", options: ["Accessible Rich Internet Applications", "Adaptive Rich Internet App", "Applied Rich Interactive Area", "None"], answer: "Accessible Rich Internet Applications" },
  { language: "HTML", question: "Which tag defines a caption for <table>?", options: ["<caption>", "<title>", "<head>", "<label>"], answer: "<caption>" },
  { language: "HTML", question: "What is the purpose of the <figure> element?", options: ["Group media with caption", "Insert figure number", "Define figure class", "None"], answer: "Group media with caption" },
  { language: "HTML", question: "Which attribute allows preloading audio/video?", options: ["preload", "autoplay", "buffer", "prestart"], answer: "preload" },
  { language: "HTML", question: "How do you specify an offline web app manifest?", options: ["manifest", "offline", "appcache", "webmanifest"], answer: "manifest" },
  { language: "HTML", question: "Which attribute targets a new browser tab/window?", options: ["target=\"_blank\"", "window=\"new\"", "newtab", "target=\"new\""], answer: "target=\"_blank\"" },
  { language: "HTML", question: "What does the <wbr> tag define?", options: ["Break opportunity", "Word break", "Line break", "Page break"], answer: "Break opportunity" },
  { language: "HTML", question: "Which attribute specifies inline CSS?", options: ["style", "class", "css", "inline"], answer: "style" },
  { language: "HTML", question: "What is the use of the <mark> tag?", options: ["Highlights text", "Bold text", "Italic text", "Underline text"], answer: "Highlights text" },
  { language: "HTML", question: "Which element allows measurement of data?", options: ["<meter>", "<gauge>", "<progress>", "<measure>"], answer: "<meter>" },
  { language: "HTML", question: "Which element represents dialog box or window?", options: ["<dialog>", "<window>", "<popup>", "<modal>"], answer: "<dialog>" },
  { language: "HTML", question: "What does <template> define?", options: ["Client-side content fragment", "Server template", "Email template", "None"], answer: "Client-side content fragment" },
  { language: "HTML", question: "Which input type is for color picker?", options: ["color", "picker", "hue", "select"], answer: "color" },
  { language: "HTML", question: "Which attribute improves security for <iframe>?", options: ["sandbox", "secure", "safemode", "frameguard"], answer: "sandbox" },



  { language: "CSS", question: "Which property sets the background color?", options: ["background-color","color","bgcolor","background"], answer: "background-color" },
  { language: "CSS", question: "How do you make the text bold?", options: ["font-weight: bold;","text-weight: heavy;","font-style: bold;","font: bold;"], answer: "font-weight: bold;" },
  { language: "CSS", question: "Which CSS property controls the text size?", options: ["font-size","text-style","font-style","text-size"], answer: "font-size" },
  { language: "CSS", question: "How do you select an element with id='header'?", options: ["#header",".header","header","*header"], answer: "#header" },
  { language: "CSS", question: "Which property is used to change the font of an element?", options: ["font-family","font-style","text-family","font-weight"], answer: "font-family" },
  { language: "CSS", question: "What does CSS stand for?", options: ["Cascading Style Sheets","Computer Style Sheets","Creative Style System","Colorful Style Sheets"], answer: "Cascading Style Sheets" },
  { language: "CSS", question: "Which syntax is correct for applying external CSS?", options: ["<link rel=\"stylesheet\" href=\"styles.css\">","<style src=\"styles.css\">","<css src=\"styles.css\">","<link stylesheet>"], answer: "<link rel=\"stylesheet\" href=\"styles.css\">" },
  { language: "CSS", question: "Which property adds space inside an element?", options: ["padding","margin","border","spacing"], answer: "padding" },
  { language: "CSS", question: "How do you center-align text?", options: ["text-align: center;","font-align: center;","align: center;","center-text: yes;"], answer: "text-align: center;" },
  { language: "CSS", question: "Which property adds space outside an element?", options: ["margin","padding","border","spacing"], answer: "margin" },
  { language: "CSS", question: "What does the CSS pseudo-class :nth-child(n) select?", options: ["Nth child elements", "Elements by index id", "Children named n", "None"], answer: "Nth child elements" },
  { language: "CSS", question: "Which property creates flexible boxes?", options: ["display: flex;", "display: box;", "display: grid;", "layout: flex;"], answer: "display: flex;" },
  { language: "CSS", question: "What is the default flex-direction?", options: ["row", "column", "row-reverse", "column-reverse"], answer: "row" },
  { language: "CSS", question: "Which property is used for CSS grid row gaps?", options: ["grid-row-gap", "row-gap", "gap", "grid-gap"], answer: "row-gap" },
  { language: "CSS", question: "How do you apply multiple shadows?", options: ["box-shadow: 1px 1px #000, 2px 2px #333;", "shadow: ...", "multiple-shadow: ...", "shadow-list: ..."], answer: "box-shadow: 1px 1px #000, 2px 2px #333;" },
  { language: "CSS", question: "Which unit is relative to font-size of element?", options: ["em", "rem", "%", "px"], answer: "em" },
  { language: "CSS", question: "What is the use of :root selector?", options: ["Targets root element", "Selects first child", "Selects body", "None"], answer: "Targets root element" },
  { language: "CSS", question: "How to include media queries?", options: ["@media screen and (max-width:600px){...}", "@media-query", "@media <600px", "media all"], answer: "@media screen and (max-width:600px){...}" },
  { language: "CSS", question: "Which property controls stacking order?", options: ["z-index", "stack", "order", "layer"], answer: "z-index" },
  { language: "CSS", question: "What is the default position value?", options: ["static", "relative", "absolute", "fixed"], answer: "static" },
  { language: "CSS", question: "Which display value hides element but keeps layout?", options: ["visibility: hidden;", "display: none;", "opacity: 0;", "collapse"], answer: "visibility: hidden;" },
  { language: "CSS", question: "What does rem unit stand for?", options: ["root em", "relative em", "regular em", "root element measurement"], answer: "root em" },
  { language: "CSS", question: "How do you target only first letter?", options: ["::first-letter", ":first-letter", ".first-letter", "#first-letter"], answer: "::first-letter" },
  { language: "CSS", question: "Which prop defines transition timing function?", options: ["transition-timing-function", "animation-timing", "timing-function", "transition-function"], answer: "transition-timing-function" },
  { language: "CSS", question: "What is the default flex-wrap value?", options: ["nowrap", "wrap", "wrap-reverse", "initial"], answer: "nowrap" },
  { language: "CSS", question: "Which property sets font fallback?", options: ["font-family", "font-stack", "font-set", "font-list"], answer: "font-family" },
  { language: "CSS", question: "What does object-fit: cover do?", options: ["Scales to fill container", "Fits inside box", "Stretches image", "No effect"], answer: "Scales to fill container" },
  { language: "CSS", question: "Which selector targets element with attr title?", options: ["[title]", ".title", "#title", ":title"], answer: "[title]" },
  { language: "CSS", question: "What is the initial value of box-sizing?", options: ["content-box", "border-box", "padding-box", "initial"], answer: "content-box" },
  { language: "CSS", question: "How do you disable text selection?", options: ["user-select: none;", "text-select: none;", "disable-select: yes;", "selection: none;"], answer: "user-select: none;" },
  { language: "CSS", question: "Which property animates CSS gradients?", options: ["background-position", "transition", "animation", "filter"], answer: "background-position" },
  { language: "CSS", question: "What is the CSS cascade order among Inline, Internal & External?", options: ["Inline > Internal > External", "External > Internal > Inline", "Internal > Inline > External", "All equal"], answer: "Inline > Internal > External" },
  { language: "CSS", question: "Which pseudo-element selects last line?", options: ["::last-line", "::last-letter", "::last-line", ":last-line"], answer: "::last-line" },


 
  { language: "JavaScript", question: "Which company originally developed JavaScript?", options: ["Netscape","Microsoft","Google","Apple"], answer: "Netscape" },
  { language: "JavaScript", question: "Which keyword declares a variable in ES6?", options: ["let","var","const","All of the above"], answer: "All of the above" },
  { language: "JavaScript", question: "How do you write 'Hello World' in an alert box?", options: ["alert('Hello World');","msg('Hello World');","alertBox('Hello World');","show('Hello World');"], answer: "alert('Hello World');" },
  { language: "JavaScript", question: "Which operator is used to assign a value?", options: ["=","==","===","=>"], answer: "=" },
  { language: "JavaScript", question: "Which method logs to console?", options: ["console.log()","log.console()","print()","console.print()"], answer: "console.log()" },
  { language: "JavaScript", question: "How do you create a function in JavaScript?", options: ["function myFunc() {}","def myFunc() {}","create myFunc() {}","func myFunc() {}"], answer: "function myFunc() {}" },
  { language: "JavaScript", question: "Which event occurs when the user clicks on an element?", options: ["onclick","onchange","onmouseclick","onhover"], answer: "onclick" },
  { language: "JavaScript", question: "How do you add a comment in JavaScript?", options: ["// This is a comment","' This is a comment","# This is a comment","/* This is a comment"], answer: "// This is a comment" },
  { language: "JavaScript", question: "What is the correct way to write an array?", options: ["let arr = [1,2,3];","let arr = (1,2,3);","let arr = {1,2,3};","let arr = \<1,2,3\>;"], answer: "let arr = [1,2,3];" },
  { language: "JavaScript", question: "Which operator checks equality without type coercion?", options: ["===","==","=>","="], answer: "===" },
  { language: "JavaScript", question: "What does NaN stand for?", options: ["Not a Number","No Answer","Null and Null","Not an Array"], answer: "Not a Number" },
  { language: "JavaScript", question: "Which method creates a new array from callback?", options: ["map()","forEach()","filter()","reduce()"], answer: "map()" },
  { language: "JavaScript", question: "Which keyword declares a constant reference?", options: ["const","let","var","fixed"], answer: "const" },
  { language: "JavaScript", question: "How do you write an async function?", options: ["async function fn(){}", "function async fn(){}", "async: fn()", "fn async {}"], answer: "async function fn(){}" },
  { language: "JavaScript", question: "Which data structure stores key‑value pairs?", options: ["Map","Set","Array","Object"], answer: "Map" },
  { language: "JavaScript", question: "What is the output of !!\"false\"?", options: ["true","false","\"false\"","undefined"], answer: "true" },
  { language: "JavaScript", question: "Which method returns promise resolved when all promises resolve?", options: ["Promise.all","Promise.race","Promise.any","Promise.resolve"], answer: "Promise.all" },
  { language: "JavaScript", question: "Which one is a truthy value?", options: ["[]","0","\"\"", "null"], answer: "[]" },
  { language: "JavaScript", question: "What is closure in JS?", options: ["Inner function with preserved scope","Loop inside function","Function outside scope","Object inside function"], answer: "Inner function with preserved scope" },
  { language: "JavaScript", question: "Which operator spreads iterable?", options: ["...","*", "&", "#"], answer: "..." },
  { language: "JavaScript", question: "Which symbol starts a generator function?", options: ["function*","*function","generator function","func*"], answer: "function*" },
  { language: "JavaScript", question: "Which keyword pauses generator?", options: ["yield","await","pause","stop"], answer: "yield" },
  { language: "JavaScript", question: "How to handle errors in promise?", options: ["catch()","then()","error()","fail()"], answer: "catch()" },
  { language: "JavaScript", question: "Which method flattens nested arrays?", options: ["flat()","flatten()","concatAll()","reduce()"], answer: "flat()" },
  { language: "JavaScript", question: "What's typeof null?", options: ["object","null","undefined","error"], answer: "object" },
  { language: "JavaScript", question: "Which checks deep equality of objects?", options: ["JSON.stringify(a) === JSON.stringify(b)","a==b","a===b","Object.is(a,b)"], answer: "Object.is(a,b)" },
  { language: "JavaScript", question: "What does debounce do?", options: ["Limits function calls","Delays execution","Loops infinitely","None"], answer: "Limits function calls" },
  { language: "JavaScript", question: "How to define default params?", options: ["function fn(a=1) {}", "function fn(a) {a=1}", "function(a ?: 1)", "default fn(a)"], answer: "function fn(a=1) {}" },
  { language: "JavaScript", question: "Which is not a primitive type?", options: ["Object","String","Number","Boolean"], answer: "Object" },
  { language: "JavaScript", question: "How to create private field in class?", options: ["#privateField","_privateField","private:", "this.private"], answer: "#privateField" },
  { language: "JavaScript", question: "What does event delegation mean?", options: ["Handle events via parent","Block events","Cancel default","None"], answer: "Handle events via parent" },

 
  { language: "Python", question: "How do you define a function in Python?", options: ["def","function","lambda","fun"], answer: "def" },
  { language: "Python", question: "Which keyword is used for conditional execution?", options: ["if","when","cond","select"], answer: "if" },
  { language: "Python", question: "How do you start a loop over a list?", options: ["for item in list:","foreach item in list:","loop item in list:","iterate list:"], answer: "for item in list:" },
  { language: "Python", question: "Which data type is immutable?", options: ["tuple","list","dictionary","set"], answer: "tuple" },
  { language: "Python", question: "How do you insert an element into a list?", options: ["list.append(x)","list.insert(x)","list.add(x)","append(list,x)"], answer: "list.append(x)" },
  { language: "Python", question: "How to handle exceptions?", options: ["try/except","catch/throw","trap/catch","error/except"], answer: "try/except" },
  { language: "Python", question: "What is the operator for exponentiation?", options: ["**","^","//","%"], answer: "**" },
  { language: "Python", question: "How do you start a comment?", options: ["#","//","/*",";"], answer: "#" },
  { language: "Python", question: "Which symbol is used for string formatting (f-strings)?", options: ["f\"...\"","\"...\"","%","$\"...\""], answer: "f\"...\"" },
  { language: "Python", question: "How do you get length of a list?", options: ["len(list)","length(list)","size(list)","count(list)"], answer: "len(list)" },
  { language: "Python", question: "What does GIL stand for in CPython?", options: ["Global Interpreter Lock","General Interface Library","Global Integration Layer","Generic Input Logger"], answer: "Global Interpreter Lock" },
  { language: "Python", question: "Which comprehension builds a dict?", options: ["{k:v for k,v in ...}","[k:v for ...]","(k:v for ...)", "{k,v for ...}"], answer: "{k:v for k,v in ...}" },
  { language: "Python", question: "How do you create an anonymous function?", options: ["lambda","def","anon","fun"], answer: "lambda" },
  { language: "Python", question: "Which module handles time-related functions?", options: ["time","datetime","calendar","timer"], answer: "datetime" },
  { language: "Python", question: "What's the result of set([1,2,2,3])?", options: ["{1,2,3}","[1,2,2,3]","(1,2,3)","Error"], answer: "{1,2,3}" },
  { language: "Python", question: "How to read a file line by line?", options: ["for line in open('file'):", "readlines()", "while not EOF", "getline()"], answer: "for line in open('file'):" },
  { language: "Python", question: "Which built-in raises exceptions?", options: ["raise","throw","error","except"], answer: "raise" },
  { language: "Python", question: "What does *args represent?", options: ["Variable positional args","List of args","Keyword args","Default args"], answer: "Variable positional args" },
  { language: "Python", question: "How to unpack tuple into variables?", options: ["a, b = (1,2)", "a = (1,2)", "(a,b) = [1,2]", "tuple(a,b)=..."], answer: "a, b = (1,2)" },
  { language: "Python", question: "Which decorator turns generator into list?", options: ["list()","@list","@generator","@toList"], answer: "list()" },
  { language: "Python", question: "What’s the purpose of __init__?", options: ["Initialize object","Delete object","Print object","None"], answer: "Initialize object" },
  { language: "Python", question: "What data type is returned by range()?", options: ["range","list","tuple","generator"], answer: "range" },
  { language: "Python", question: "Which keyword is for context manager?", options: ["with","using","open","context"], answer: "with" },
  { language: "Python", question: "How to catch multiple exceptions?", options: ["except A,B:","except (A,B):","except A or B:","except"], answer: "except (A,B):" },
  { language: "Python", question: "What does __repr__ do?", options: ["Official string representation","Documentation","User display","Delete object"], answer: "Official string representation" },
  { language: "Python", question: "Which module supports regex?", options: ["re","regex","pyregex","regexp"], answer: "re" },
  { language: "Python", question: "How to copy list deeply?", options: ["import copy; copy.deepcopy()", "list.copy()", "copy()", "[:copy]"], answer: "import copy; copy.deepcopy()" },


 
  { language: "Java", question: "Java is _____?", options: ["Compiled","Interpreted","Both","None"], answer: "Both" },
  { language: "Java", question: "Which keyword is used to create a class?", options: ["class","create","struct","object"], answer: "class" },
  { language: "Java", question: "How do you declare the main method?", options: ["public static void main(String[] args)","public void main(String[] args)","static void main[]","public main(String args)"], answer: "public static void main(String[] args)" },
  { language: "Java", question: "Which data type is used to create a variable that should store text?", options: ["String","Txt","string","char"], answer: "String" },
  { language: "Java", question: "How do you add a single-line comment?", options: ["// comment","# comment","/* comment","-- comment"], answer: "// comment" },
  { language: "Java", question: "Which keyword is used to inherit a class?", options: ["extends","implements","inherits","super"], answer: "extends" },
  { language: "Java", question: "Which package contains Scanner class?", options: ["java.util","java.io","java.lang","java.net"], answer: "java.util" },
  { language: "Java", question: "Which exception must be caught or declared?", options: ["Checked Exception","Unchecked Exception","Error","Runtime Exception"], answer: "Checked Exception" },
  { language: "Java", question: "What is the size of int?", options: ["32 bits","16 bits","64 bits","8 bits"], answer: "32 bits" },
  { language: "Java", question: "What is JVM?", options: ["Java Virtual Machine","Java Visual Machine","Java Version Manager","None"], answer: "Java Virtual Machine" },
  { language: "Java", question: "Which method compares strings?", options: ["equals()","==","compare()","match()"], answer: "equals()" },
  { language: "Java", question: "What does JVM do?", options: ["Executes bytecode","Compiles code","Interprets source","All"], answer: "Executes bytecode" },
  { language: "Java", question: "Which collection is thread-safe?", options: ["Vector","ArrayList","LinkedList","HashMap"], answer: "Vector" },
  { language: "Java", question: "What is autoboxing?", options: ["Automatic wrapper conversion","Boxing integers","Memory cleanup","None"], answer: "Automatic wrapper conversion" },
  { language: "Java", question: "Which keyword prevents method overriding?", options: ["final","static","native","const"], answer: "final" },
  { language: "Java", question: "What does transient keyword do?", options: ["Excludes field from serialization","Freezes var","Temporary var","All"], answer: "Excludes field from serialization" },
  { language: "Java", question: "Which interface has method run()?", options: ["Runnable","Threadable","Executeable","Callable"], answer: "Runnable" },
  { language: "Java", question: "What is diamond operator <> used for?", options: ["Type inference in generics","Comparison","Elimination","None"], answer: "Type inference in generics" },
  { language: "Java", question: "Which package for file I/O?", options: ["java.io","java.nio","java.util","java.net"], answer: "java.io" },
  { language: "Java", question: "Which keyword starts a multithread block?", options: ["synchronized","threaded","async","parallel"], answer: "synchronized" },
  { language: "Java", question: "Which exception is unchecked?", options: ["RuntimeException","IOException","Exception","Throwable"], answer: "RuntimeException" },
  { language: "Java", question: "What’s purpose of interface default methods?", options: ["Provide method implementation","Declare variables","Constructors","Threads"], answer: "Provide method implementation" },
  { language: "Java", question: "Which stream is unbuffered?", options: ["FileInputStream","BufferedInputStream","DataInputStream","ObjectInputStream"], answer: "FileInputStream" },
  { language: "Java", question: "Which annotation marks deprecated?", options: ["@Deprecated","@obsolete","@deprecated","@Old"], answer: "@Deprecated" },
  { language: "Java", question: "What does Class.forName() return?", options: ["Class object","Instance of class","Source file","None"], answer: "Class object" },
  { language: "Java", question: "Which keyword for resource management?", options: ["try-with-resources","try-resources","resource","manage"], answer: "try-with-resources" },


  { language: "C", question: "C is a _____ level language.", options: ["Low","High","Middle","None"], answer: "Middle" },
  { language: "C", question: "Which function is used to print to standard output?", options: ["printf()","cout<<","print()","Console.Write()"], answer: "printf()" },
  { language: "C", question: "Which header file is needed for printf?", options: ["stdio.h","iostream.h","conio.h","string.h"], answer: "stdio.h" },
  { language: "C", question: "How do you write a single-line comment?", options: ["// comment","/* comment","# comment","<!-- comment -->"], answer: "// comment" },
  { language: "C", question: "Which operator is used to access the value at a pointer?", options: ["*","&","->","%"], answer: "*" },
  { language: "C", question: "What is the correct syntax to declare an array of ints?", options: ["int arr[10];","arr{10};","int[] arr = new int[10];","array arr[10];"], answer: "int arr[10];" },
  { language: "C", question: "Which loop will run at least once?", options: ["do‑while","while","for","if"], answer: "do‑while" },
  { language: "C", question: "Which function is used to deallocate memory malloc()?", options: ["free()","delete","destroy()","dealloc()"], answer: "free()" },
  { language: "C", question: "What is the correct way to include a header file?", options: ["#include <stdio.h>","#import <stdio.h>","#include \"stdio.h\"","#using <stdio.h>"], answer: "#include <stdio.h>" },
  { language: "C", question: "What does sizeof return for int?", options: ["4","2","8","Depends on implementation"], answer: "Depends on implementation" },
  { language: "C", question: "Which header declares malloc?", options: ["stdlib.h","memory.h","stddef.h","alloc.h"], answer: "stdlib.h" },
  { language: "C", question: "What is undefined behavior?", options: ["Program behavior is unpredictable","Compile error","Runtime exception","Deprecated warning"], answer: "Program behavior is unpredictable" },
  { language: "C", question: "Which operator combines statements?", options: ["comma ( , )","semicolon","colon","ampersand"], answer: "comma ( , )" },
  { language: "C", question: "What is volatile keyword?", options: ["Prevent compiler optimization","Volatile memory","Unsigned variable","Mutable var"], answer: "Prevent compiler optimization" },
  { language: "C", question: "Is C pass-by-value or reference?", options: ["Value","Reference","Both","Neither"], answer: "Value" },
  { language: "C", question: "Which function converts string to int?", options: ["atoi()","strtol()","convert()","stoi()"], answer: "atoi()" },
  { language: "C", question: "Which type promotes automatically in arithmetic?", options: ["int","char","float","double"], answer: "int" },
  { language: "C", question: "What does const keyword do?", options: ["Read-only variable","Constant memory","Constant pointer","None"], answer: "Read-only variable" },
  { language: "C", question: "Which macro defines conditional compilation?", options: ["#ifdef","#define","#if","#ifndef"], answer: "#ifdef" },
  { language: "C", question: "How to comment multiple lines?", options: ["/* */","//","<!-- -->", "''' '''"], answer: "/* */" },
  { language: "C", question: "What's the return type of main?", options: ["int","void","char","float"], answer: "int" },
  { language: "C", question: "Which function compares memory blocks?", options: ["memcmp()","strcomp()","strcmp()","memcomp()"], answer: "memcmp()" },
  { language: "C", question: "Which header for string functions?", options: ["string.h","strings.h","cstring","strutils"], answer: "string.h" },
  { language: "C", question: "What is segmentation fault?", options: ["Invalid memory access","Divide by zero","Syntax error","Link error"], answer: "Invalid memory access" },
  { language: "C", question: "Which storage class is local to function?", options: ["auto","static","extern","register"], answer: "auto" },
  { language: "C", question: "What does static keyword do for functions?", options: ["Limits scope to file","Global scope","Inline","None"], answer: "Limits scope to file" },

  
  { language: "MySQL", question: "Which command is used to retrieve data in SQL?", options: ["SELECT","GET","FETCH","PULL"], answer: "SELECT" },
  { language: "MySQL", question: "How do you filter records in SQL?", options: ["WHERE","FILTER","HAVING","SELECT"], answer: "WHERE" },
  { language: "MySQL", question: "Which clause is used to sort the result-set?", options: ["ORDER BY","GROUP BY","SORT BY","ARRANGE BY"], answer: "ORDER BY" },
  { language: "MySQL", question: "How do you remove duplicates from result?", options: ["SELECT DISTINCT","SELECT UNIQUE","SELECT ALL","SELECT NONE"], answer: "SELECT DISTINCT" },
  { language: "MySQL", question: "Which keyword is used to count rows?", options: ["COUNT()","TOTAL()","SUM()","NUMBER()"], answer: "COUNT()" },
  { language: "MySQL", question: "Which SQL statement is used to delete data?", options: ["DELETE","REMOVE","DROP","ERASE"], answer: "DELETE" },
  { language: "MySQL", question: "Which clause groups rows that have same values?", options: ["GROUP BY","ORDER BY","HAVING","CONNECT BY"], answer: "GROUP BY" },
  { language: "MySQL", question: "Which statement is used to add new row to table?", options: ["INSERT INTO","ADD ROW","UPDATE","CREATE ROW"], answer: "INSERT INTO" },
  { language: "MySQL", question: "How do you change data in a table?", options: ["UPDATE","MODIFY","CHANGE","SET"], answer: "UPDATE" },
  { language: "MySQL", question: "Which statement adds index?", options: ["CREATE INDEX","ADD INDEX","CREATE KEY","ADD KEY"], answer: "CREATE INDEX" },
  { language: "MySQL", question: "Which clause filters groups?", options: ["HAVING","WHERE","GROUP BY","FILTER"], answer: "HAVING" },
  { language: "MySQL", question: "Which keyword makes JOIN optional?", options: ["LEFT OUTER JOIN","INNER JOIN","FULL JOIN","STRICT JOIN"], answer: "LEFT OUTER JOIN" },
  { language: "MySQL", question: "How do you remove table structure?", options: ["DROP TABLE","DELETE TABLE","REMOVE TABLE","TRUNCATE TABLE"], answer: "DROP TABLE" },
  { language: "MySQL", question: "Which command shows table structure?", options: ["DESCRIBE table","SHOW COLUMNS","EXPLAIN table","All"], answer: "All" },
  { language: "MySQL", question: "Which data type is for true/false?", options: ["BOOLEAN","BOOL","TINYINT(1)","All"], answer: "All" },
  { language: "MySQL", question: "Which index speeds up full-text search?", options: ["FULLTEXT","BTREE","HASH","SPATIAL"], answer: "FULLTEXT" },
  { language: "MySQL", question: "Which function returns current date/time?", options: ["NOW()","CURRENT_TIMESTAMP","SYSDATE()","GETDATE()"], answer: "NOW()" },
  { language: "MySQL", question: "How to rotate logs for binary logging?", options: ["FLUSH LOGS","ROTATE LOGS","RESET MASTER","RESET SLAVE"], answer: "FLUSH LOGS" },
  { language: "MySQL", question: "Which isolation level is strictest?", options: ["SERIALIZABLE","REPEATABLE READ","READ COMMITTED","READ UNCOMMITTED"], answer: "SERIALIZABLE" },
  { language: "MySQL", question: "Which engine supports transactions?", options: ["InnoDB","MyISAM","MEMORY","CSV"], answer: "InnoDB" },
  { language: "MySQL", question: "Which function counts distinct?", options: ["COUNT(DISTINCT col)","COUNT(col)","COUNT(*)","COUNT_ALL()"], answer: "COUNT(DISTINCT col)" },
  { language: "MySQL", question: "How to change column type?", options: ["ALTER TABLE t MODIFY c NEWTYPE","ALTER COLUMN","CHANGE COLUMN","MODIFY COLUMN"], answer: "ALTER TABLE t MODIFY c NEWTYPE" },
  { language: "MySQL", question: "Which command sets a savepoint?", options: ["SAVEPOINT name","SET SAVEPOINT","MARK SAVEPOINT","CHECKPOINT"], answer: "SAVEPOINT name" },
  { language: "MySQL", question: "Which command rolls back to savepoint?", options: ["ROLLBACK TO SAVEPOINT","ROLLBACK SAVEPOINT","UNDO SAVEPOINT","REVERT TO name"], answer: "ROLLBACK TO SAVEPOINT" },
  { language: "MySQL", question: "Which clause limits rows returned?", options: ["LIMIT","TOP","ROWNUM","FETCH"], answer: "LIMIT" },
  { language: "MySQL", question: "How to rename a table?", options: ["RENAME TABLE old TO new","ALTER TABLE old RENAME TO new","RENAME old new","CHANGE TABLE old TO new"], answer: "RENAME TABLE old TO new" },
  { language: "MySQL", question: "Which clause calculates cumulative sum?", options: ["OVER (ORDER BY ...)", "GROUP BY", "HAVING", "ORDER BY"], answer: "OVER (ORDER BY ...)" }
];


let currentQuestionIndex = 0;
let score = 0;
let selectedLanguage = localStorage.getItem("selectedLanguage");
let questions = allQuestions.filter(q => q.language === selectedLanguage);

function loadQuestion() {
  const questionElement = document.getElementById("question-text");
  const countElement = document.getElementById("question-count");
  const optionsElement = document.getElementById("options");

  if (currentQuestionIndex >= questions.length) {
    document.querySelector(".quiz-box").innerHTML = `<h2>Quiz Completed!</h2><p>Your Score: ${score} / ${questions.length}</p>`;
    return;
  }

  let currentQuestion = questions[currentQuestionIndex];
  countElement.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
  questionElement.textContent = currentQuestion.question;
  optionsElement.innerHTML = "";

  currentQuestion.options.forEach(option => {
    const btn = document.createElement("button");
    btn.classList.add("option-btn");
    btn.textContent = option;
    btn.onclick = () => selectOption(btn, currentQuestion.answer);
    optionsElement.appendChild(btn);
  });
}

function selectOption(button, correctAnswer) {
  const allBtns = document.querySelectorAll(".option-btn");
  allBtns.forEach(btn => btn.disabled = true);
  if (button.textContent === correctAnswer) {
    button.style.backgroundColor = "green";
    score++;
  } else {
    button.style.backgroundColor = "red";
    allBtns.forEach(btn => {
      if (btn.textContent === correctAnswer) btn.style.backgroundColor = "green";
    });
  }
}

document.getElementById("next-btn").onclick = () => {
  currentQuestionIndex++;
  loadQuestion();
};

window.onload = loadQuestion;
