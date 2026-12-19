(function(r){
const BANK={
"Full Stack Developer":[
{q:"What is the difference between SQL and NoSQL databases?",kw:["table","schema","relational","document","scal","json","flexible"],a:"SQL databases are relational, with tables and a fixed schema. NoSQL databases store flexible documents or key-values and scale horizontally."},
{q:"Explain what a REST API is.",kw:["http","get","post","resource","stateless","json","endpoint"],a:"A REST API exposes resources through HTTP endpoints using methods like GET and POST. It is stateless and usually returns JSON."},
{q:"What is the difference between var, let and const in JavaScript?",kw:["scope","hoist","reassign","block","function"],a:"var is function scoped and hoisted. let and const are block scoped; let can be reassigned, const cannot."},
{q:"How does authentication differ from authorization?",kw:["identity","permission","login","role","token","access"],a:"Authentication verifies who you are (login). Authorization decides what you can access based on your role or permissions."}],
"Java Developer":[
{q:"What are the four pillars of OOP?",kw:["encapsul","inherit","polymorph","abstract"],a:"Encapsulation, inheritance, polymorphism and abstraction."},
{q:"What is the difference between an interface and an abstract class?",kw:["multiple","method","implement","extend","abstract","constructor"],a:"A class can implement many interfaces but extend only one abstract class. Abstract classes can hold state and constructors."},
{q:"Explain the difference between ArrayList and LinkedList.",kw:["array","index","node","insert","random","access","memory"],a:"ArrayList uses a dynamic array with fast random access. LinkedList uses nodes and is faster for insertions and deletions."},
{q:"What is exception handling in Java?",kw:["try","catch","finally","throw","checked","error"],a:"Use try, catch and finally to handle runtime errors. Checked exceptions must be declared or handled."}],
"HR Round":[
{q:"Tell me about yourself.",kw:["student","project","skill","goal","learn","intern","passion"],a:"Give a short summary: education, key skills, projects or internship, and your career goal."},
{q:"What are your strengths and weaknesses?",kw:["strength","weakness","improve","example","team","learn"],a:"Name a real strength with an example, and a genuine weakness with how you are improving it."},
{q:"Why should we hire you?",kw:["skill","value","learn","team","contribute","project","company"],a:"Connect your skills and projects to the company's needs, and show you learn fast and work well in a team."},
{q:"Where do you see yourself in five years?",kw:["grow","skill","role","lead","company","learn","goal"],a:"Show realistic growth: stronger skills, more responsibility, and contribution to the company."}],
"Python Developer":[
{q:"What is the difference between a list and a tuple in Python?",kw:["mutable","immutable","bracket","parenthes","change","faster"],a:"Lists are mutable and use []. Tuples are immutable and use (), are slightly faster, and can be dictionary keys."},
{q:"What are decorators in Python?",kw:["function","wrap","modify","@","behaviour","another"],a:"A decorator is a function that wraps another function to add behaviour without changing its code. It is applied with @."},
{q:"Explain list comprehension.",kw:["list","loop","concise","expression","for","line"],a:"A short way to build a list from a loop in one line, like [x*x for x in range(5)]."},
{q:"What is the difference between == and is in Python?",kw:["value","identity","memory","object","same","equal"],a:"== compares values. is checks whether both names point to the same object in memory."}],
"Web Developer":[
{q:"What is the CSS box model?",kw:["content","padding","border","margin"],a:"Every element is a box made of content, padding, border and margin, from inside to outside."},
{q:"What is the difference between Flexbox and Grid?",kw:["one","two","dimension","row","column","layout"],a:"Flexbox lays out items in one dimension (row or column). Grid handles two dimensions, rows and columns, at once."},
{q:"What is the DOM?",kw:["document","tree","object","html","javascript","element","manipulate"],a:"The Document Object Model is a tree of objects representing the HTML page, which JavaScript can read and change."},
{q:"What is the difference between == and === in JavaScript?",kw:["type","coerc","strict","value","compar"],a:"== compares values after type coercion. === is strict and compares both value and type."}],
"SQL and Databases":[
{q:"What is the difference between a primary key and a foreign key?",kw:["unique","identif","reference","table","relationship","null"],a:"A primary key uniquely identifies each row and cannot be null. A foreign key references a primary key in another table to link them."},
{q:"Explain the different types of SQL joins.",kw:["inner","left","right","full","match","rows"],a:"INNER returns matching rows. LEFT and RIGHT keep all rows from one side. FULL keeps all rows from both."},
{q:"What is normalization?",kw:["redundan","duplicate","table","anomal","organiz","normal"],a:"Organizing data into related tables to remove duplicate data and avoid update anomalies."},
{q:"What is the difference between DELETE, TRUNCATE and DROP?",kw:["row","where","structure","table","rollback","remove"],a:"DELETE removes chosen rows (with WHERE) and can be rolled back. TRUNCATE removes all rows. DROP removes the whole table and its structure."}]
};
Object.values(BANK).forEach(l=>l.forEach((x,i)=>x.d=['easy','easy','medium','hard'][i]||'medium'));
function score(role,answers,bank){const qs=(bank||BANK)[role]||[];const items=qs.map((x,i)=>{const t=(answers[i]||"").toLowerCase();
const tt=t.replace(/[^a-z]/g,"");const has=k=>t.includes(k)||tt.includes(k);const covered=x.kw.filter(has),missed=x.kw.filter(k=>!has(k));
const need=Math.ceil(x.kw.length*0.6);let s=t.trim().length<15?0:Math.min(100,Math.round(covered.length/need*100));
return{q:x.q,score:s,covered,missed,model:x.a,answer:answers[i]||""}});
const total=items.length?Math.round(items.reduce((a,b)=>a+b.score,0)/items.length):0;return{total,items}}
r.MM={BANK,score};if(typeof module!=="undefined")module.exports=r.MM;
})(typeof window!=="undefined"?window:globalThis);
