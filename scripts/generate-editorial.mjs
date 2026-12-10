// Read only literal metadata from article source files. No page code is executed.
import ts from "typescript";
import {readdir,readFile,mkdir,writeFile} from "node:fs/promises";
import {join,relative} from "node:path";
const root="src/app", records=[], skipped=[];
const folders=["articles","id/artikel","activities","id/kegiatan"];
const origin="https://www.tobasmartfarming.com";
async function walk(dir){const files=[];for(const entry of await readdir(dir,{withFileTypes:true})){const p=join(dir,entry.name);if(entry.isDirectory())files.push(...await walk(p));else if(entry.name==="page.tsx")files.push(p)}return files}
function literal(node,vars,depth=0){if(!node||depth>20)return undefined;if(ts.isStringLiteralLike(node))return node.text;if(node.kind===ts.SyntaxKind.FalseKeyword)return false;if(node.kind===ts.SyntaxKind.TrueKeyword)return true;if(ts.isIdentifier(node))return literal(vars.get(node.text),vars,depth+1);if(ts.isPropertyAccessExpression(node)){const value=literal(node.expression,vars,depth+1);return value&&Object.hasOwn(value,node.name.text)?value[node.name.text]:undefined}if(ts.isElementAccessExpression(node)){const value=literal(node.expression,vars,depth+1),key=literal(node.argumentExpression,vars,depth+1);return value&&typeof key==="string"&&Object.hasOwn(value,key)?value[key]:undefined}if(ts.isAsExpression(node)||ts.isSatisfiesExpression(node)||ts.isParenthesizedExpression(node))return literal(node.expression,vars,depth+1);if(ts.isObjectLiteralExpression(node)){const out={};for(const p of node.properties){if(ts.isPropertyAssignment(p)&&p.name&&(ts.isIdentifier(p.name)||ts.isStringLiteralLike(p.name)))out[p.name.text]=literal(p.initializer,vars,depth+1);else if(ts.isShorthandPropertyAssignment(p))out[p.name.text]=literal(vars.get(p.name.text),vars,depth+1)}return out}if(ts.isArrayLiteralExpression(node))return node.elements.map(e=>literal(e,vars,depth+1));}
function topic(path){if(/lawful|cyber|forensic|security|keamanan|stealer|bssn/.test(path))return "cybersecurity";if(/vlan|routing|packet|network|jaringan/.test(path))return "networking";if(/grafana|iot|cloud|esp32|mqtt/.test(path))return "iot";if(/vpd|microclimate|mikroklimat|temperature|suhu|kriging|ac-dan|ac-and/.test(path))return "microclimate";if(/haze|asap|crop|tanaman|pertanian-indonesia/.test(path))return "agriculture";if(/ai-trends|tren-ai|passengers|reinforcement|control/.test(path))return "ai-control";return "perspective"}
for(const folder of folders)for(const file of await walk(join(root,folder))){
 const path="/"+relative(root,file).replaceAll("\\","/").replace(/page\.tsx$/,"");
 const source=ts.createSourceFile(file,await readFile(file,"utf8"),ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
 const vars=new Map();
 // Resolve named imports of literal constants from local modules only; never execute modules.
 for(const statement of source.statements){
  if(!ts.isImportDeclaration(statement)||!ts.isStringLiteral(statement.moduleSpecifier))continue;
  const spec=statement.moduleSpecifier.text,bindings=statement.importClause?.namedBindings;
  if(!spec.startsWith("@/")||!bindings||!ts.isNamedImports(bindings))continue;
  let imported;for(const ext of [".ts",".tsx"]){const candidate=join("src",spec.slice(2)+ext);try{imported=ts.createSourceFile(candidate,await readFile(candidate,"utf8"),ts.ScriptTarget.Latest,true);break}catch(e){if(e.code!=="ENOENT")throw e}}
  if(!imported)continue;
  for(const binding of bindings.elements){const name=binding.propertyName?.text||binding.name.text;for(const st of imported.statements){if(!ts.isVariableStatement(st)||!st.modifiers?.some(m=>m.kind===ts.SyntaxKind.ExportKeyword))continue;for(const d of st.declarationList.declarations)if(ts.isIdentifier(d.name)&&d.name.text===name)vars.set(binding.name.text,d.initializer)}}
 }
 for(const statement of source.statements)if(ts.isVariableStatement(statement))for(const d of statement.declarationList.declarations){
  if(ts.isIdentifier(d.name))vars.set(d.name.text,d.initializer);
  else if(ts.isObjectBindingPattern(d.name)&&d.initializer)for(const b of d.name.elements)if(ts.isIdentifier(b.name)&&!b.dotDotDotToken){const key=b.propertyName||b.name;if(ts.isIdentifier(key)||ts.isStringLiteral(key))vars.set(b.name.text,ts.factory.createElementAccessExpression(d.initializer,ts.factory.createStringLiteral(key.text)))}
 }
 const m=literal(vars.get("metadata"),vars);
 const canonical=m?.alternates?.canonical;
 if(typeof canonical!=="string"||new URL(canonical,origin).href!==origin+path||typeof m.title!=="string"||typeof m.description!=="string"||m.robots?.index===false){skipped.push({path,reason:"No self-canonical literal title and description, or excluded"});continue}
 const date=m.openGraph?.publishedTime;const lang=path.startsWith("/id/")||path.includes("bangkit-penelitian-indonesia")?"id":"en";
 records.push({path,title:m.title,description:m.description,date:typeof date==="string"&&/^\d{4}-\d\d-\d\d/.test(date)?date.slice(0,10):null,lang,topic:topic(path),translation:m.alternates?.languages?.[lang==="id"?"en":"id"]||null,kind:folder.includes("activit")||folder.includes("kegiatan")?"activity":"article"});
}
records.sort((a,b)=>(b.date||"").localeCompare(a.date||"")||a.path.localeCompare(b.path));
if(records.filter(r=>r.kind==="article").length<20)throw Error("Unexpectedly incomplete article registry");
await mkdir("src/generated",{recursive:true});await writeFile("src/generated/editorial.json",JSON.stringify(records,null,2)+"\n");
await mkdir("qa-artifacts",{recursive:true});await writeFile("qa-artifacts/editorial-registry.json",JSON.stringify({count:records.length,skipped},null,2));
console.log("Editorial registry:",records.length,"records;",skipped.length,"skipped");for(const row of skipped)console.log("Editorial excluded",row.path,row.reason);
