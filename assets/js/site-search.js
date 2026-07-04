const pages = [

{title:"Word to PDF",url:"tools/word-to-pdf.html"},
{title:"PDF to Word",url:"tools/pdf-to-word.html"},
{title:"PDF Compress",url:"tools/pdf-compress.html"},
{title:"Image to PDF",url:"tools/image-to-pdf.html"},

{title:"Remove Extra Spaces",url:"tools/remove-extra-spaces.html"},
{title:"URL Encoder Decoder",url:"tools/url-encoder.html"},
{title:"HTML Encoder Decoder",url:"tools/html-encoder.html"},
{title:"CSS Minifier",url:"tools/css-minifier.html"},
{title:"JavaScript Minifier",url:"tools/javascript-minifier.html"},
{title:"Barcode Generator",url:"tools/barcode-generator.html"},

{title:"Mathematics Formula Hub",url:"formulas/index.html"},
{title:"Algebra",url:"formulas/math/algebra.html"},
{title:"Geometry",url:"formulas/math/geometry.html"},
{title:"Coordinate Geometry",url:"formulas/math/coordinate-geometry.html"},
{title:"Trigonometry",url:"formulas/math/trigonometry.html"},
{title:"Mensuration",url:"formulas/math/mensuration.html"},
{title:"Calculus",url:"formulas/math/calculus.html"},
{title:"Statistics",url:"formulas/math/statistics.html"},
{title:"Probability",url:"formulas/math/probability.html"},
{title:"Vectors",url:"formulas/math/vectors.html"},
{title:"Matrices",url:"formulas/math/matrices.html"}

];

function searchSite(){

const input=document.getElementById("siteSearch").value.toLowerCase();

const results=document.getElementById("searchResults");

results.innerHTML="";

pages.forEach(page=>{

if(page.title.toLowerCase().includes(input)){

results.innerHTML +=
`<a href="${page.url}" class="search-item">${page.title}</a>`;

}

});

}