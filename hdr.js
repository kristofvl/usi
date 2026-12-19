// --- header shape: the two numbers to tweak ---------------------------------
const HDR_H = 97; // header height in px (desktop; mobile stays 47)
const SLANT_DEG = 20; // shear angle in degrees: + leans like "/" (uni-siegen.de), - leans like "\"
// -----------------------------------------------------------------------------
let imgwidth = "196px",
	i1adj = HDR_H - 84 + "px", // logos stay anchored to the bottom edge (41px at 125px)
	i2adj = HDR_H - 68 + "px", // (57px at 125px)
	isMobile = false; // defaults for non-mobile
var doc = document,
	win = window;
var dwidth = doc.documentElement.clientWidth;
var dheight = doc.documentElement.clientHeight;
if (dwidth < 700 || dheight < 700) isMobile = true;
if (isMobile) {
	((imgwidth = "140px"), (i1adj = "-4px"), (i2adj = "7px")); // header tweaks for mobile users
}
let Header =
	`<div id="usi_header"><a href="https://www.uni-siegen.de"><img src="img/unis.svg" width="` +
	imgwidth +
	`" style="z-index:9; position:relative;left:2px;top:` +
	i1adj +
	`"></img></a>
 <a href="index.html"><img src="img/logo.svg" width="` +
	imgwidth +
	`" style="z-index:1; position:absolute; top:` +
	i2adj +
	`; right:10px;"></img></a>
 </div>`;
let menuItems = [
	["team", "Team"],
	["teach", "Teaching"],
	["pubs", "Publications"],
	["res", "Research"],
	["data", "Datasets"],
	["vids", "Videos"],
	["cont", "Contact"],
];
var hdrElem = doc.getElementById("hdr");
if (hdrElem) hdrElem.innerHTML = Header;
var bar = doc.createElement("div");
bar.setAttribute("id", "bar");
let inhtml =
	`<div style="overflow:hidden;"><div id="left-right" onclick="menuClick()"><span class="ham-menu"></span>
 UbiComp &#x2192; ` +
	doc.currentScript.getAttribute("strng") +
	`</div></div></div><div id="menu">`;

const outsideMenuListener = (event) => {
	if (
		!(
			doc.getElementById("left-right").contains(event.target) ||
			doc.getElementById("menu").contains(event.target)
		)
	) {
		doc.getElementById("menu").style.height = "0px";
		removeMenuClickListener();
	}
};
const removeMenuClickListener = () => {
	doc.removeEventListener("click", outsideMenuListener);
};
function menuClick() {
	let s = doc.getElementById("menu").style;
	s.height = s.height === "0px" ? "320px" : "0px";
	if (s.height === "320px") doc.addEventListener("click", outsideMenuListener);
}

for (var i = 0; i < menuItems.length; i++)
	inhtml +=
		`<a href="` + menuItems[i][0] + `.html">` + menuItems[i][1] + `</a>`;
inhtml += `</div >`;
bar.innerHTML = inhtml;
hdrElem.parentNode.insertBefore(bar, hdrElem.nextSibling);

function draw_header() {
	var x_size =
		win.innerWidth ||
		doc.documentElement.clientWidth ||
		doc.getElementsByTagName("body")[0].clientWidth;
	if (x_size > 1280) x_size = 1280;
	var hdr = doc.getElementById("usi_header");
	var svg = doc.createElementNS("http://www.w3.org/2000/svg", "svg");
	svg.setAttribute("z-index", 5);
	svg.setAttribute("width", x_size);
	// drawn height, and the x offset between the top and bottom end of a diagonal edge
	// (bottom = top + SLANT, so SLANT < 0 leans like "/"):
	var H = isMobile ? 47 : HDR_H,
		SLANT = -Math.round(H * Math.tan((SLANT_DEG * Math.PI) / 180));
	svg.setAttribute("height", H);
	svg.setAttribute("style", "position:absolute;left:0px");
	// L = x of the left block's top-right corner (widened for "/" so its bottom stays as wide as before)
	var L = (isMobile ? 145 : 200) + Math.max(0, -SLANT),
		x = [0, L, L + SLANT, 0],
		w = L + 5,
		rightW = isMobile ? 147 : 217,
		c = [
			"#0d3f00",
			"#0d4f30",
			"#0e5f50",
			"#0e6f60",
			"#0e7f70",
			"#0f8f80",
			"#0f9f90",
			"#0faea0",
			"#0fbfb0",
			"#0fcec0",
			"#0fdfd0",
			"#ffffff",
		],
		maxP = c.length;
	for (p = 0; p < maxP; p++) {
		var poly = doc.createElementNS("http://www.w3.org/2000/svg", "polygon");
		poly.setAttribute("fill", c[p]);
		poly.setAttribute("id", "poly" + p);
		poly.setAttribute(
			"points",
			x[0] + ",0 " + x[1] + ",0 " + x[2] + "," + H + " " + x[3] + "," + H,
		);
		if (p == maxP - 1) poly.setAttribute("z-index", 1);
		// updates for the next round:
		if (p == 0) x[3] = SLANT;
		for (i = 0; i < 4; i++) x[i] += w;
		if (p == maxP - 2) {
			x[1] = x[2] = x_size;
		}
		if (p == 0) {
			w = Math.floor(
					(x_size - rightW - L - Math.max(0, SLANT)) / (maxP - 2),
				);
			x[1] = x[0] + w;
			x[2] = x[3] + w;
		}
		svg.appendChild(poly);
	}
	var poly = doc.createElementNS("http://www.w3.org/2000/svg", "polygon"); // left white slash
	poly.setAttribute("fill", "white");
	poly.setAttribute(
		"points",
		L + ",0 " + (L + 5) + ",0 " + (L + 5 + SLANT) + "," + H + " " + (L + SLANT) + "," + H,
	);
	svg.appendChild(poly);
	previousSVG = hdr.lastChild;
	if (previousSVG.tagName == "svg") previousSVG.remove();
	hdr.appendChild(svg);
	// redo scaling for mobile devices:
	if (isMobile) {
		doc.getElementById("usi_header").style.height = "47px";
		svg.setAttribute("height", "47px");
	} else {
		doc.getElementById("usi_header").style.height = HDR_H + "px";
	}
	doc.getElementById("poly1").style.fillOpacity = 1;
}

var FadeInt,
	imgCntr = 0;
function hdrFade() {
	FadeInt = setInterval(function () {
		if (doc.getElementById("poly1").style.fillOpacity != "1") {
			for (p = 1; p < 11; p++)
				doc.getElementById("poly" + p).style.fillOpacity = "1";
		} else {
			switch (imgCntr) {
				case 0:
					doc.getElementById("usi_header").style.backgroundImage =
						'url("img/gadgets.jpg")';
					break;
				case 1:
					doc.getElementById("usi_header").style.backgroundImage =
						'url("img/hoeld.jpg")';
					break;
				case 2:
					doc.getElementById("usi_header").style.backgroundImage =
						'url("img/header.jpg")';
					break;
			}
			imgCntr = imgCntr < 2 ? imgCntr + 1 : 0;
			for (p = 1; p < 11; p++)
				doc.getElementById("poly" + p).style.fillOpacity = "0.7";
		}
	}, 4000);
}

draw_header();
if (!isMobile) hdrFade();
for (p = 1; p < 11; p++)
	doc.getElementById("poly" + p).style.fillOpacity = "0.9";

// add title:
var title = doc.createElement("title");
title.innerHTML = "UbiComp, " + doc.currentScript.getAttribute("strng");
doc.getElementsByTagName("head")[0].appendChild(title);

// menu collapse fix:
doc.getElementById("menu").style.height = "0px";

setTimeout(function () {
	doc.getElementById("usi_header").style.top = "0px";
	doc.getElementById("usi_header").style.left = "0px";
	doc.getElementById("usi_header").style.opacity = "1";
}, 400);
setTimeout(function () {
	doc.getElementById("left-right").style.left = "0px";
	doc.getElementById("left-right").style.opacity = "1";
}, 790);
setTimeout(function () {
	var elems = doc.getElementsByClassName("lstEntry");
	for (i = 0; i < elems.length; i++) {
		elems[i].style.height = "170px";
		elems[i].style.opacity = "1";
	}
}, 100);

win.addEventListener(
	"resize",
	function (event) {
		draw_header(false);
		clearInterval(FadeInt);
		hdrFade();
	},
	true,
);

// add footer content:
ftr = doc.getElementById("usi_ftr");
if (ftr) {
	ftr.innerHTML = "";
	const href = window.location.href;
	ftr.innerHTML = href.includes("uni-siegen.de")
		? '<a href="https://www.uni-siegen.de/start/kontakt/datenschutzerklaerung.html.en?lang=en" style="color: white;">privacy policy</a>'
		: href.includes("github")
			? 'Hosted by <a href="https://github.com" style="color:white;">GitHub</a>'
			: 'Hosted by <a href="https://codeberg.org" style="color:white;">Codeberg</a>';
	ftr.innerHTML += `<span style="float:right;margin-right:7px;">made with <a href="https://codeberg.org/kvl/usi" style="color:white;">usi</a>, ${Date.now().toString(16)}</span>`;
}
