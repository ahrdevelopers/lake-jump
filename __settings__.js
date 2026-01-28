

var logueado = false;

var LANGS_OBJ    = {
		"en" : 0,
		"de" : 1,
		"nl" : 2
	};
	var selectedLang = LANGS_OBJ.en;
	try {
		var search       = location.search.substring(1);
		var searchParams = JSON.parse(
			"{\"" + decodeURI(search).replace(/"/g, "\\\"").replace(/&/g, "\",\"").replace(/=/g, "\":\"") + "\"}");

		selectedLang = LANGS_OBJ[ searchParams.locale ] || LANGS_OBJ.en;
	} catch (e) {}

	//lang
	var lenguajeManual = true;
	var lenguajeEl     = selectedLang;
	//end lang
        
    var APP = null;
    var hiloStart = null;    
    var timeToStartGame = 300;
	 hiloStart = setInterval(esperaJuegoListo,300);
	
	function esperaJuegoListo()
	{
		if(APP != null)
		{		
		
			onGameLoad();
			clearInterval(hiloStart);          
			hiloStart = setInterval(empezarJuego,timeToStartGame);
		}
	}
	function empezarJuego()
	{
		clearInterval(hiloStart);       
		APP.start();	
		
			if(isMobile.any())
			{
				window.innerWidth  = document.body.offsetWidth;
				window.innerHeight = document.body.offsetHeight;				
				var width  = Math.min(window.innerWidth, window.innerHeight);
				var height = Math.max(window.innerWidth, window.innerHeight);
				APP.resizeCanvas(width, height);
			}			
	}
	
	var isMobile = {
            Android: function() {
                return navigator.userAgent.match(/Android/i);
            },
            BlackBerry: function() {
                return navigator.userAgent.match(/BlackBerry/i);
            },
            iOS: function() {
                return navigator.userAgent.match(/iPhone|iPad|iPod/i);
            },
            Opera: function() {
                return navigator.userAgent.match(/Opera Mini/i);
            },
            Windows: function() {
                return navigator.userAgent.match(/IEMobile/i) || navigator.userAgent.match(/WPDesktop/i);
            },
            any: function() {
                return (isMobile.Android() || isMobile.BlackBerry() || isMobile.iOS() || isMobile.Opera() || isMobile.Windows());
            }
        };
        
    var landscapeMode = false;
	var randomLevels = true;
	var soundOff      = true;
	var rotate        = document.getElementById("rotate");
	var width, height;
	if (window.isMobile.any() && window.innerHeight < window.innerWidth) {
		landscapeMode      = true;
		width              = window.innerWidth;
		height             = window.innerHeight;
		window.innerWidth  = height;
		window.innerHeight = width;
	}        

	function loadjscssfile(filename, filetype) {
		if (filetype == "js") { //if filename is a external JavaScript file
			var fileref = document.createElement("script");
			fileref.setAttribute("type", "text/javascript");
			fileref.setAttribute("src", filename);
		} else if (filetype == "css") { //if filename is an external CSS file
			var fileref = document.createElement("link");
			fileref.setAttribute("rel", "stylesheet");
			fileref.setAttribute("type", "text/css");
			fileref.setAttribute("href", filename);
		}
		if (typeof fileref != "undefined")
			document.getElementsByTagName("head")[ 0 ].appendChild(fileref);
	}

ASSET_PREFIX = "";
SCRIPT_PREFIX = "";
SCENE_PATH = "954878.json";
CONTEXT_OPTIONS = {
    'antialias': false,
    'alpha': true,
    'preserveDrawingBuffer': false,
    'preferWebGl2': false
};
SCRIPTS = [ 32920872, 32920912, 32920665, 32920906, 32920292, 32920910, 32920282, 32921147, 32920590, 32920524, 32920376, 32920666, 32920620, 32920914, 32920925, 32920916, 32920955, 32920902, 32920587, 32920392, 32920953, 32920958, 32920492, 33232833, 33507378 ];
if(!isMobile.any())
    CONFIG_FILENAME = "config.json";
else 
   CONFIG_FILENAME = "config_mobile.json";
INPUT_SETTINGS = {
    useKeyboard: true,
    useMouse: true,
    useGamepads: false,
    useTouch: true
};
pc.script.legacy = false;
PRELOAD_MODULES = [
];







(
		function() {
			"use strict";
		
			var scope          = {};

			function getScore() {
				return _globalScore;
			}

			var startInterval;
			Object.defineProperty(scope, "quickstartGame", {
				value : function quickstartGame() {
					clearTimeout(startInterval);
					try {
						if (window.gameFinished) return;
                     if (_control && _control.screen2D.findByName("Logo").enabled) {
						    skipMenu = true;
                        if(_control != null)
                           _control.finalForzado();
                     }
                     else{
							startInterval = setTimeout(scope.quickstartGame, 300);
						}
                     
					} catch (e) {}
				}
			});
			Object.defineProperties(window, {
				onGameUpdate : {
					value : function(scoreAdded) {
					
					}
				},
				onGameLoad : {
					value : function onGameLoad(time) {
						if (window.gameFinished) return;
						console.log("GAME LOAD WAS CALLED!!! ", time);
						if (landscapeMode) {
							window.innerWidth  = height;
							window.innerHeight = width;
                         rotate = document.getElementById("rotate");
							rotate.style.display = "block";
						}
						if (window.isMobile.any()) {
							window.addEventListener("resize", ChangeOrientation, false);
							window.addEventListener("orientationchange", ChangeOrientation, false);
						}
					}
				},

				onGameStart : {
					value : function onGameStart() {
					
					}
				},

				onGameEnd : {
					value : function onGameEnd() {					
						Object.defineProperty(window, "gameFinished", {
							value : true
						});
					}
				}
			});

			function ChangeOrientation() {
				window.innerWidth  = document.body.offsetWidth;
				window.innerHeight = document.body.offsetHeight;
				if (document.body.offsetHeight < document.body.offsetWidth) {
					rotate.style.display = "block";
				} else {
					rotate.style.display = "none";
				}
				var width  = Math.min(window.innerWidth, window.innerHeight);
				var height = Math.max(window.innerWidth, window.innerHeight);
				APP.resizeCanvas(width, height);
			}

		
		}
	)();

