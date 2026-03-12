// JavaScript Document
/*********** Player level constants and attributes are initialized here ********************/

var isSliderDisable=false;
var gModLen, gLessonLen, gTopLen, gPageLen;
var gCurrMod=0, gCurrLess=0, gCurrTop=0, gCurrPage=0;
var lPageRefPath="";
var gTotalPages, gCurrPageNum;
var currentAudioObj=0;
var visitedActvity1=false;
var visitedActvity2=false;
var gCurrSndObj, gCurrVdoObj;
var isAudioStreamPlaying = false;
var gAssessmentCounter = 0; //Count assessment attempt
var playPauseAudioStream = false;
var IsScrom = true;
var isBackBtnEnable = false;
var isNextBtnEnable = false;
var isTransEnable = false;
var isAudioEnable = true;
var isCourseLogoPresent = true;
var pageObj="";
//var gModCompArr, gLessonCompArr, gTopCompArr, gPagesCompArr;
var gCompModArr = new Array(), gCompLessArr = new Array(), gCompTopArr = new Array(), gCompPageArr = new Array();
var gLabVisitedArr = new Array();
var iOS = (navigator.userAgent.match(/(iPad|iPhone|iPod)/g) ? true : false);
var isMac = navigator.platform.toUpperCase().indexOf('MAC')>=0;
var ver = iOSversion();

var gModuleArr = new Array();
var iPadAudioPlayed = false;
var isPreloadPlayed = false;
var isAudioPlaying = false;
/* Nikhil A. */
var gPageCompCondArr = new Array();
var gPageTrackingArr = new Array();
var pageTracking; 
var gPageCompCondVal = 0;
var isBookMarkPopupShown = false;
var ua = navigator.userAgent.toLowerCase();
var isiPAD = ua.indexOf("ipad") > -1; //&& ua.indexOf("mobile");
//var isiPAD = true; //&& ua.indexOf("mobile");
var isInActivity = false;
var _currAudioPlayingPath;
var gItemAudioPath=[];
var checkblinkGlwBtn;
var bAudioDisable = ""; //To hold the information about page audio
var bAudioMute = false; //To hold the state of volume control
var bAudioPlaying = false; //To hold current audio state (play / pause)

var bPageStateChange = true; //To hold any kind of change (e.g. page change, menu open, popup open etc.)
var bAudioCompleted = true;
var bFlashFallbackActive = false;
var isIntroPage = false;
var isPaused=false
//For audio sync variables
var currCue = 0;
var currCueVid=0;
var updateContentArray = [];
var gAudioId="";
var isAndroid= (/android/i.test(navigator.userAgent.toLowerCase()));	
var is7Inch=false;
var is10Inch=false;
var isIpad2=false;
var IdentityShown, solutionWindow;
var tempStr = "";

var testCompoundName ="";


//Chemistry
var selectedCompoundObj //content the xml object of the selected compound
var selectedLabObj //content the xml object of the selected Lab compound obj
var selectedCompoundId = -1 //content will be a no. of selected compound
var anionTest = "no" //yes/no/complete
var cationTest = "no" //yes/no/complete
var userLevel = ""
var cationTestCmpltFlg = false;
var anionTestCmpltFlg = false;
var compCationId;
var compAnionId;
var totalCationIdArr = []; //contain all assigned cation IDs
var totalAnionIdArr = []; //contain all assigned Anion IDs

function fnCreateXMLObjArr(){
	var moduleCounter, lessonCounter, topicCounter, pageCounter, totalPageCounter;
	moduleCounter = 0;
	totalPageCounter = 0;
	oXML.find("MODULE").each(function() {
		gModuleArr[moduleCounter] = $(this);
		gModuleArr[moduleCounter].Lessons = new Array();
		lessonCounter = 0;
		$(this).find("LESSON").each(function() {
			gModuleArr[moduleCounter].Lessons[lessonCounter] = $(this);
			gModuleArr[moduleCounter].Lessons[lessonCounter].Topics = new Array();
			topicCounter = 0;
			$(this).find("TOPIC").each(function() {
				gModuleArr[moduleCounter].Lessons[lessonCounter].Topics[topicCounter] = $(this)
				gModuleArr[moduleCounter].Lessons[lessonCounter].Topics[topicCounter].Pages = new Array();
				pageCounter = 0;
				$(this).find("PAGE").each(function() {
					gModuleArr[moduleCounter].Lessons[lessonCounter].Topics[topicCounter].Pages[pageCounter] = $(this)
					if($(this).attr("SHOWINMENU")!="F"){
						//To exclude not shown on menu.
						totalPageCounter++;
					}
					$(this).attr("PAGEDISPNO", totalPageCounter)
					pageCounter++;
				});
				topicCounter++;
			});
			lessonCounter++;
		});
		moduleCounter++;
	});
	gTotalPages = totalPageCounter;
		
}

function fnCreatePreCacheArr()
{
	var tempArr = new Array();
	var fileCounter = 0;
	oXML.find("PRELOADDATA").each(function() {
		$(this).find("PreloadFile").each(function(){
			tempArr[fileCounter] = $(this);
			fileCounter++;
		});
	});
	fnPreCacheData(tempArr);
}

function fnPreCacheData(tempArr)
{
	var idcnt = 0;
	for(var i=0;i<tempArr.length;i++)
		{
			var tempObj = new Object();
			if(tempArr[i].attr("type") == "Audio")
			{			
			//
				
			}else{
				tempObj.src = tempArr[i].attr("Path");
			}
			if((iOS)&&(tempArr[i].attr("type") == "Audio")){
				//
			}else{
				tempObj.id = idcnt;
				manifest[idcnt] = tempObj;
				idcnt++;
		}
	}
	fnCreateManifestCache(manifest, handleComplete);	
}
function fnCreateManifestCache(pManifest, callback){
	var tArray = [];
	var idcnt = 0;
	for(var i=0;i<pManifest.length;i++)
	{
		if(pManifest[i].path != undefined){
			tArray[idcnt]= pManifest[i].path;
			idcnt++;
		}
		if(pManifest[i].src != undefined ){
			tArray[idcnt]= pManifest[i].src;
			idcnt++;
		}
	}
	preloadimages(tArray, callback)
}
function preloadimages(arr, callback){
    var newimages=[], loadedimages=0
    var arr=(typeof arr!="object")? [arr] : arr
    function imageloadpost(){
        loadedimages++;
        if (loadedimages==arr.length){
            //alert("All images have loaded (or died trying)!");
			//$(".cLoader").hide();
			if(callback != undefined){
				callback();
			}
        }
    }
    for (var i=0; i<arr.length; i++){
        newimages[i]=new Image()
        newimages[i].src=arr[i]
		newimages[i].id = (i+1)
        newimages[i].onload=function(){
            imageloadpost();
        }
        newimages[i].onerror=function(){
			imageloadpost();
			}
		}
}
function isActive(obj){
  return $(obj).hasClass("activcls");
}

function fnAddPlayerEvents(){
	fnInitialize();
	playerToggleAciteClass();
	$("#clsNxtBtn").click(function(e) {
        if(isActive(this))
		   fnGetPage("NEXT");
    });	
	$("#clsAudioOffBtn,#clsAudioOnBtn").click(function(e){
	
		if(isActive(this))
		fnSoundOnOff();
	});
	$("#clsMnuBtn").click(function(e){
		if(isActive(this)){
			fnLoadMenu();
		}else{
			disablePopup();
		}
	});
	$("#clsExitBtn").click(function(e){
		if(isActive(this))
		{
			var arrIOSVer = String(ver).split(',');
			//alert("version:"+ver+' *-* '+(parseInt(arrIOSVer[0]) == 8 && parseInt(arrIOSVer[1]) >= 0 && parseInt(arrIOSVer[1]) <= 2));
			if(parseInt(arrIOSVer[0]) == 8 && parseInt(arrIOSVer[1]) >= 0 && parseInt(arrIOSVer[1]) <= 2){				
				BVScorm_adlOnunload();
				alert("Close window from browser's exit button");
			}else
				fnLoadExitPopup();
		}
	});
	$("#clsInfoBtn").click(function(e){
		  fnLoadHelpPopup();
	});	
	$("#clsGlosBtn").click(function(e){
	//uncomment below two lines for activating glossary button
		//if(isActive(this))
		  //fnLoadGlossaryPopup();
	});
	$("#clsRefBtn").click(function(e){		
		if(isActive(this))
		  fnLoadReferencesPopup();
	});
	$("#clsBackBtn").click(function(e) {
		if($("#clsBackBtn").hasClass("clsDisBackBtn")){
			return;
		}
		if(isActive(this)){
			if( isInActivity ) {
	   			var lPageId = gModuleArr[gCurrMod].Lessons[gCurrLess].Topics[gCurrTop].Pages[gCurrPage].attr("ID");
				fnJumpToPageByID(lPageId)			
			}else{
				fnGetPage("PREV");
			}
		}
    });
	
	$("#clsHomeBtn").off("click");
	
	
	$("#clsHomeBtn").on("click", homeClick);
	
	
	
	 $("#popupClose").click(function(){
		if(isActive(this))
        disablePopup();  
   });
  /* $("#clsReplayBtn").click(function(e){
		fnReplayPage();
	});*/
	$("#clsReplay").click(function(){
		if($("#clsReplay").css("opacity") != 1 ){
			return
		}
		if(isActive(this)){
			if( isInActivity ) {
	   			replayAudio();
	   		} else {
	   			var lPageId = gModuleArr[gCurrMod].Lessons[gCurrLess].Topics[gCurrTop].Pages[gCurrPage].attr("ID");
				fnJumpToPageByID(lPageId)
	   		}	
		}
	});
	$("#transcriptBtn").click(function(){ 
		if(isActive(this))
        fnTranscript();  
	});
	/* 	$("#transcriptExitBtn").click(function(){
		//if(isActive(this))
        fnTranscript();  
		//setTranscriptButtonState("TRUE")
	}); */
	
	$("#id_transcriptClose").click(function(){ 
		//if(isActive(this))
        fnTranscript();  
		//setTranscriptButtonState("TRUE")
	});
	
	$("#clsReplayBtn").click(function (e){
		replayAudio();
	});

	$("#clsPlayPauseBtn, .clsPause, .clsPlay").off("click");
	$("#clsPlayPauseBtn, .clsPause, .clsPlay").on("click", function (e) {
		if( !$('#clsPlayPauseBtn').hasClass("clsPlayDisable") ) {
			isPaused=!isPaused;
			if(videoObjectId==null)
				videoPlaying=false;
			playPauseAudio();
		}
	});
	/**Commented for locking the transcript box : JIVAN**/
  //$( "#id_transcriptBox" ).draggable({ containment: ".pg-pageContent" });

	//setTimeout(function(){$("#id_transcriptBox").droppable("disable");},1000);
	 $("#id_transcriptBox").mousedown(function() {
	 $('#id_transcriptBox').css('cursor','pointer');
	});
	$("#id_transcriptBox").mouseup(function(){
	 $('#id_transcriptBox').css('cursor','default');
	});
 
}
function homeClick(){
	$(".test_cation, .test_anion, .test_Next_Solution").hide();
	fnSetCurrSndObj(null);	
	fnJumpToPageByID("M0L1T1P1");	
}

//For Creating menu pop up
function loadPopup(){  
	/* $( ".menubg" ).animate({
    opacity: 0.7}, 200); */
	var str = "<div class='menubg'></div>" 
	/* $('.player-container').prepend(str); */
	
	var options = {direction:"down"}
    //loads popup only if it is disabled  
    if($(".menuCover").data("state")==0){  
        $(".menuCover").css({  
           // "opacity": "0.7"  
        });  
        /*$(".bgPopup").fadeIn("medium");  */
		//$( ".menuCover" ).effect( "slide", options, 500, showmenuCover );
		$( ".menuCover" ).show()
        $( ".menuCover" ).click(function(){
			//disablePopup();// Use to hide menu click on screen
		})
        $(".menuCover").data("state",1);  
    }  
}  

function showmenuCover()
{
	$(".MenuPopup").fadeIn("medium"); 
}
  
function disablePopup(){
$('#clsMnuBtn').removeClass("activMenu").addClass("deactivMenu"); 
//$('#clsMnuBtn .menuHover').css("visibility","hidden");
//$('#clsMnuBtn .menuHover').css("width","33%");
	fnPlayAudio();
	playerToggleAciteClass();
	var options = {direction:"left",mode:"hide"}
    if ($(".menuCover").data("state")==1){  
		$(".menubg").remove();
       /* $(".bgPopup").fadeOut("medium");  */
        $(".MenuPopup").fadeOut("medium");  
        $(".menuCover").data("state",0); 
		/*$(".bgPopup").remove();*/
		$(".MenuPopup").remove();
		//$( ".menuCover" ).effect( "slide", options, 500, hidemenuCover );		
		hidemenuCover()
    }  
}  

function hidemenuCover(){
 $(".menuCover").remove();
} 
 
function centerPopup(){
    var winw = $(window).width();  
    var winh = $(window).height();  
    var popw = $('.Popup').width();  
    var poph = $('.Popup').height();  
    $(".Popup").css({  
        "position" : "absolute",  
        "top" : 20,  
        "left" : winw/2-popw/2  
    });  
    //IE6  	
    $(".bgPopup").css({  
        "height": winh    
    });  
}  

function fnLoadMenu()
{
	if($("#clsMnuBtn").css("opacity") != 1 ){
		return;
	}
	playerToggleAciteClass();
	fnPauseAudio();	
	//$("<div class='menuCover'><div class='MenuPopup'></div></div>").insertAfter('#contentFrame');
	$("<div class='menuCover'><div class='MenuPopup'></div></div>").insertAfter('.gridContainer');
	//alert("In")
	$(".menuCover").data("state",0);
	$('#clsMnuBtn').removeClass("deactivMenu").addClass("activMenu"); 
	//$('#clsMnuBtn .menuHover').css("visibility","visible");
	//$('#clsMnuBtn .menuHover').css("transform","scale(3,1)");
	//centerPopup(); 
	loadPopup();
	/*$.get('menu.html', {}, function(data, status, xhr) {
		var a = window.location.href;
		var b = a.split("?")[0];
		var c = b.substr(0, b.lastIndexOf("/"))
		var updatedData = data.replace(/media\/(images|css|js|assets)+/g, c+"/media/$1");
		//updatedData = data.replace(/css\/(images|css|js|assets)+/g, c+"/css/$1");
		$('.MenuPopup').html(updatedData);
		//perCachePageImagesAudio();
	});*/
						
	$('.MenuPopup').load('components/menu.html');
}
//Exit Pop

function loadExitPopup(){  
var options={}
    //loads popup only if it is disabled  
    if($(".bgPopup").data("state")==0){  
        $(".bgPopup").css({  
            //"opacity": "0.7"  
        });  
        /*$(".bgPopup").fadeIn("medium");*/
		//$( ".bgPopup" ).effect( "slide", options, 500, showExitPopUp );
		$( ".bgPopup" ).show()
		showExitPopUp()
        $(".bgPopup").data("state",1);  
    }  
}  
 function showExitPopUp(){
 //alert('done')
 $(".ExitPopup").fadeIn("medium");
} 

function hideExitPopUp(){
 //alert('done')
 $(".bgPopup").remove();
}
function disableExitPopup(){
	fnPlayAudio();
	var options = {mode:"hide"}
    if ($(".bgPopup").data("state")==1){  
        /*$(".bgPopup").fadeOut("medium");  */
		
        $(".ExitPopup").fadeOut("medium");  
        $(".bgPopup").data("state",0); 
		
		$(".ExitPopup").remove();		
		//$( ".bgPopup" ).effect( "slide", options, 500, hideExitPopUp);
		hideExitPopUp()
    }  
}  

function centerExitPopup(){
    var winw = $(window).width();
    var winh = $(window).height();  
    var popw = $('.ExitPopup').width();
    var poph = $('.ExitPopup').height();
    $(".ExitPopup").css({  
        "position" : "absolute",  
        "top" : 0,  
        //"left" : winw/2-popw/2  
		"left" : 0
    });  
    //IE6  
    $(".bgPopup").css({  
        "height": winh    
    });  
}  
function fnLoadExitPopup()
{
	if(IsScrom)
	{
		fnSetCoreData();
	}
	fnPauseAudio();
	/*playerToggleAciteClass();
	if (window.confirm("Are you want to exit.") == true){
		BVScorm_adlOnunload();
		
	}else{
		playerToggleAciteClass();
		fnPlayAudio();
	}*/
	//fnPauseVideo();	
	$("<div class='ExitPopup'></div><div class='bgPopup'></div>").insertAfter('.clsPreloader');
	//alert("In")
	$(".bgPopup").data("state",0);
	centerExitPopup(); 
	loadExitPopup(); 
	/*$.get('exit.html', {}, function(data, status, xhr) {
		var a = window.location.href;
		var b = a.split("?")[0];
		var c = b.substr(0, b.lastIndexOf("/"))
		var updatedData = data.replace(/media\/(images|css|js|assets)+/g, c+"/media/$1");
		$('.ExitPopup').html(updatedData);
		//perCachePageImagesAudio();
	});*/
	
	$('.ExitPopup').load('components/exit.html');

}

function fnLoadHelpPopup() {
	
	fnPauseAudio();
	$("<div class='HelpPopup'></div><div class='bgHelpPopup'></div>").insertAfter('.gridContainer');
	$(".bgHelpPopup").data("state",0);
	centerHelpPopup(); 
	loadHelpPopup(); 
	/*$.get('help.html', {}, function(data, status, xhr) {
		var a = window.location.href;
		var b = a.split("?")[0];
		var c = b.substr(0, b.lastIndexOf("/"))
		var updatedData = data.replace(/media\/(images|css|js|assets)+/g, c+"/media/$1");
		$('.HelpPopup').html(updatedData);
		
	});*/
		$('.HelpPopup').load('components/help.html');
}

function fnLoadGlossaryPopup() {
	if($("#clsGlosBtn").css("opacity") != 1 ){
		return
	}
	fnPauseAudio();
	$("<div class='HelpPopup'></div><div class='bgHelpPopup'></div>").insertAfter('.gridContainer');
	$(".bgHelpPopup").data("state",0);
	centerHelpPopup(); 
	loadHelpPopup(); 
	$.get('components/glossary.html', {}, function(data, status, xhr) {
		var a = window.location.href;
		var b = a.split("?")[0];
		var c = b.substr(0, b.lastIndexOf("/"))
		var updatedData = data.replace(/media\/(images|css|js|assets)+/g, c+"/media/$1");
		$('.HelpPopup').html(updatedData);
		//perCachePageImagesAudio();
	});
	
	//$('.HelpPopup').load('glossary.html');
	
}

function fnLoadReferencesPopup() {	
	if($("#clsRefBtn").css("opacity") != 1 ){
		return
	}
	fnPauseAudio();
	$("<div class='HelpPopup'></div><div class='bgHelpPopup'></div>").insertAfter('.gridContainer');
	$(".bgHelpPopup").data("state",0);
	centerHelpPopup(); 
	loadHelpPopup(); 
	//alert("Ref-Path = "+lPageRefPath)
	$.get(lPageRefPath, {}, function(data, status, xhr) {
		var a = window.location.href;
		var b = a.split("?")[0];
		var c = b.substr(0, b.lastIndexOf("/"))
		var updatedData = data.replace(/media\/(images|css|js|assets)+/g, c+"/media/$1");
		$('.HelpPopup').html(updatedData);
		//perCachePageImagesAudio();
	});
	
	//$('.HelpPopup').load('references.html');	
}

//Exit Pop
function loadHelpPopup() {
var options={}
    //loads popup only if it is disabled  
    if($(".bgHelpPopup").data("state")==0){  
        $(".bgHelpPopup").css({  
            "opacity": "0.1"  
        });  
        /*$(".bgPopup").fadeIn("medium");
		$( ".bgHelpPopup" ).effect("progress", options, 300, showHelpPopUp);*/
		showHelpPopUp();	
		$(".bgHelpPopup").data("state",1);  
    }  
}  

function showHelpPopUp() {
	$(".HelpPopup").fadeIn();
} 

function hideHelpPopUp(){
	$(".bgHelpPopup").remove();
}
function disableHelpPopup() {	
	fnPlayAudio();
	var options = {mode:"hide"}
    if ($(".bgHelpPopup").data("state")==1){  
        /*$(".bgPopup").fadeOut("medium");  */
        $(".HelpPopup").fadeOut("medium");  
        $(".bgHelpPopup").data("state",0); 
		
		$(".HelpPopup").remove();		
		$( ".bgHelpPopup" ).effect("slide", options, 300, hideHelpPopUp);
    }  
}

function centerHelpPopup() {
    var winw = $(window).width();  
    var winh = $(window).height();  
    var popw = $('.HelpPopup').width();  
    var poph = $('.HelpPopup').height();  
    $(".HelpPopup").css({  
        "position" : "absolute",  
        "top" : 0,  
        "left" : 0  
    });  
    //IE6  
    $(".bgHelpPopup").css({  
        "height": winh    
    });  
}  

function fnGetPage(lCase){
	//
	fnResetAudioProgressBar();
	if($("#jplayerPlay").hasClass("jp-play-deactive")){
		$("#jplayerPlay").addClass("jp-play");
		$("#jplayerPlay").removeClass("jp-play-deactive");
	}

	$('#contentFrame').html("");
	$('#contentFrame').empty();
	var lCurrPgNum, lCurrTopNum, lCurrLessNum, lCurrModNum;
	lCurrPgNum = gCurrPage;
	lCurrTopNum = gCurrTop;
	lCurrLessNum = gCurrLess;
	lCurrModNum = gCurrMod;
	switch(lCase)
	{
		case "SAME":
		break;
		case "NEXT":
			gCurrPageNum++;
			//alert((lCurrPgNum<gModuleArr[lCurrModNum].Lessons[lCurrLessNum].Topics[lCurrTopNum].Pages.length-1))
			// pending - gStartAssessmet = true on skill check intro page
			if(gStartAssessmet){
				if(gCurrQuestionCnt >= gShowQuestionCnt){ //Once All question shown
					for(var i= 1;i<gModuleArr[lCurrModNum].Lessons[lCurrLessNum].Topics[lCurrTopNum].Pages.length;i++){
						if(gModuleArr[lCurrModNum].Lessons[lCurrLessNum].Topics[lCurrTopNum].Pages[i].attr("ISSKILLCHECK")!="Y"){ // Find Result page ID
							var lPageId = gModuleArr[lCurrModNum].Lessons[lCurrLessNum].Topics[lCurrTopNum].Pages[i].attr("ID");
							break;
						}								
					}
					fnJumpToPageByID(lPageId);
				}else{
					var lPageId = gRandAssessmentQustArr[gCurrQuestionCnt];					
					gCurrQuestionCnt++;
					fnJumpToPageByID(lPageId);
				}
			}else if(lCurrPgNum<gModuleArr[lCurrModNum].Lessons[lCurrLessNum].Topics[lCurrTopNum].Pages.length-1)
			{
				lCurrPgNum++;
				//fnLoadPage(lCurrModNum,lCurrLessNum,lCurrTopNum,lCurrPgNum);
				var lPageId = gModuleArr[lCurrModNum].Lessons[lCurrLessNum].Topics[lCurrTopNum].Pages[lCurrPgNum].attr("ID");
		//fnLoadPage(gCurrMod, gCurrLess, gCurrTop, gCurrPage);
		fnJumpToPageByID(lPageId)
			}
			else
			{
				if(lCurrTopNum<gModuleArr[lCurrModNum].Lessons[lCurrLessNum].Topics.length-1)
				{
					lCurrTopNum++;
					lCurrPgNum = 0;
					//fnLoadPage(lCurrModNum,lCurrLessNum,lCurrTopNum,lCurrPgNum);
					var lPageId = gModuleArr[lCurrModNum].Lessons[lCurrLessNum].Topics[lCurrTopNum].Pages[lCurrPgNum].attr("ID");
					//fnLoadPage(gCurrMod, gCurrLess, gCurrTop, gCurrPage);
					fnJumpToPageByID(lPageId)
				}
				else if(lCurrLessNum<gModuleArr[lCurrModNum].Lessons.length-1)
				{
					lCurrLessNum++;
					lCurrTopNum=0;
					lCurrPgNum = 0;
					//fnLoadPage(lCurrModNum,lCurrLessNum,lCurrTopNum,lCurrPgNum);
					var lPageId = gModuleArr[lCurrModNum].Lessons[lCurrLessNum].Topics[lCurrTopNum].Pages[lCurrPgNum].attr("ID");
					//fnLoadPage(gCurrMod, gCurrLess, gCurrTop, gCurrPage);
					fnJumpToPageByID(lPageId)
				}
				else if(lCurrModNum<gModuleArr.length-1)
				{
					lCurrModNum++;
					lCurrLessNum=0;
					lCurrTopNum=0;
					lCurrPgNum = 0;
					//fnLoadPage(lCurrModNum,lCurrLessNum,lCurrTopNum,lCurrPgNum);
					var lPageId = gModuleArr[lCurrModNum].Lessons[lCurrLessNum].Topics[lCurrTopNum].Pages[lCurrPgNum].attr("ID");
					//fnLoadPage(gCurrMod, gCurrLess, gCurrTop, gCurrPage);
					fnJumpToPageByID(lPageId)
				}
			}
		break;
		case "PREV":
			var currPageId = gModuleArr[lCurrModNum].Lessons[lCurrLessNum].Topics[lCurrTopNum].Pages[lCurrPgNum].attr("ID");

		if(gModuleArr[lCurrModNum].Lessons[lCurrLessNum].Topics[lCurrTopNum].Pages[lCurrPgNum].attr("PREVPAGE") != "" && gModuleArr[lCurrModNum].Lessons[lCurrLessNum].Topics[lCurrTopNum].Pages[lCurrPgNum].attr("PREVPAGE") != undefined )
		{
			var lPageId = gModuleArr[lCurrModNum].Lessons[lCurrLessNum].Topics[lCurrTopNum].Pages[lCurrPgNum].attr("PREVPAGE");
		}else{ 
		
		if(lCurrPgNum > 0)
		{
			lCurrPgNum--;
		}
			else
			{
				if(lCurrTopNum>0)
				{
					lCurrTopNum--;
				}
				else
				{
					if(lCurrLessNum>0)
					{
						lCurrLessNum--;
					}
					else if(lCurrModNum>0)
					{
						lCurrModNum--;
						lCurrLessNum = gModuleArr[lCurrModNum].Lessons.length-1;
					}
					lCurrTopNum = gModuleArr[lCurrModNum].Lessons[lCurrLessNum].Topics.length-1;
				}
				lCurrPgNum = gModuleArr[lCurrModNum].Lessons[lCurrLessNum].Topics[lCurrTopNum].Pages.length-1;
			}
			gCurrPageNum--;
			//fnLoadPage(lCurrModNum,lCurrLessNum,lCurrTopNum,lCurrPgNum);
			var lPageId = gModuleArr[lCurrModNum].Lessons[lCurrLessNum].Topics[lCurrTopNum].Pages[lCurrPgNum].attr("ID");
		}
		//fnLoadPage(gCurrMod, gCurrLess, gCurrTop, gCurrPage);
		
			/*Added to solve page loading issue on Jump to assessment intro */
			fnJumpToPageByID(lPageId)
			
		 sliderEnable()
		fnEnableForword(true);
		fnEnableReverse(true);
		break;
	}
}

function fnInitialize(){
	var courseTitle = oXML.find("COURSETITLE").text();
	$("#CourseTitleFrame").html('<span id="spnCourseTitleTxt"  UNSELECTABLE="on">'+courseTitle+'</span>');
	$("#jquery_jplayer_1").bind($.jPlayer.event.play, function(event) { // Add a listener to report the time play began
		isAudioStreamPlaying = true;
	});
	
	$("#jquery_jplayer_1").bind($.jPlayer.event.pause, function(event) { // Add a listener to report the time play began
		isAudioStreamPlaying = false;
		$("#jplayerPlay").removeClass("jp-play-deactive");
		$("#jplayerPlay").addClass("jp-play");		
	});
	
}

function fnLoadPage(lModNum,lLessNum,lTopNum,lPageNum){
	/*if(jQuery.browser.msie){
		document.onselectstart = function() { return false; }
	}else{
		document.onmousedown = function() { return false; }
	}*/
	TweenMax.killAll();
	gAudioId="";
	/**to avoid selectable**/
	/*$('html').on("dragstart, selectstart",function(a){
		this.stopPropagation()
		this.find("*").andSelf().attr("unselectable","on");
	});*/
	
	try{
		fnSetCurrSndObj(null);	
	}catch(e){
		
	}
	
	//playPauseAudio();
	
	fnPauseVideo();	
	videoObjectId=null;
	

	$('#contentFrame').html("");
	$('#contentFrame').empty();
	 sliderEnable();
	fnEnableForword(true);
	fnEnableReverse(true);
	$("#clsHomeBtn").css("display","block");
	$(".gridContainer").removeClass("labBG");
	if(gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[lPageNum].attr("BG") == "LAB"){
		$(".gridContainer").addClass("labBG");
	}else if(gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[lPageNum].attr("BG") == "INTRO"){
		$("#clsHomeBtn").css("display","none");
	}
	//Refresh Assessment
	/*if(gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[lPageNum].attr("ASSESSMENTREFRESH") == "Y"){
		fnReInitAssessment()
	}*/
	//
	gIsAssessment = ( gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].attr("ISSKILLCHECK") == "Y" ) ? true : false;
	gIsPageSkillCheck = ( gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[lPageNum].attr("ISSKILLCHECK") == "Y" ) ? true : false;
	//To unbind previous page audio events
	isIntroPage = false;
	//Added to show preloader for first page
	fnShowPreLoader();
	fnResetAudioProgressBar();
	//---------------------------
	$('#contentFrame').html(""); //Added to remove last embedded Flash video from the page
	//fnDesiableBack(true);
	//fnDesiableNext(true);
	//Setting Location for SCORM
	//BVScorm_setlocation(gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[lPageNum].attr("ID")) 
	//gIsPageSkillCheck ? BVScorm_setlocation(gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[0].attr("ID")) : BVScorm_setlocation(gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[lPageNum].attr("ID"));
	if(gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[lPageNum].attr("BOOKMARK") != "N"){
		if(IsScrom)
		{
			BVScorm_setlocation(gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[lPageNum].attr("ID"));
		}
	}
	
	gCurrPage = lPageNum;
	gCurrTop = lTopNum;
	gCurrLess = lLessNum;
	gCurrMod = lModNum;
	if( gIsAssessment ) {
		gAssessmentTotalQuestions = fnGetTotalQuestions();
	}
	if( !gIsPageSkillCheck ) {
		if(gCurrPageNum==1)
		{
			fnDesiableBack(true);
			fnDesiableNext(false);
		} else if(gCurrPageNum==gTotalPages)
		{
			fnDesiableNext(true);
				gIsAssessment ? fnDesiableBack(true) : fnDesiableBack(false);
		} else {
			fnDesiableBack(false);
			fnDesiableNext(false);
		}
	} else {
		fnDesiableBack(true);
		fnDesiableNext(true);
		//fnHideShowAudioPlayer(true);
	}
	
	var isBackDis = gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[lPageNum].attr("BACKDISABLE");
	if(isBackDis == "T"){
		fnDesiableBack(true);
	}
	
	var isNxtDis = gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[lPageNum].attr("NEXTDISABLE");
	
	var isCurrPgComp = fnCheckPageComplection(gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[lPageNum].attr("ID"))
	if(isNxtDis == "T" && !isCurrPgComp){
		fnDesiableNext(true);
	}
	
	gPageCompCondVal = 0;
	fnShowHidePlayerControls( true );
	//gPageCompCondArr = new Array();
	pageTracking = new Object();
	pageTracking.id = gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[lPageNum].attr("ID");
	if( !gIsAssessment ) {
		if(!chckPageVisited(pageTracking.id)){
			gPageCompCondArr = new Array(parseInt(gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[lPageNum].attr("MAXCONDITION")));
			pageTracking.trackingArr = gPageCompCondArr;
			gPageTrackingArr.push(pageTracking); 
		} else {
			// commented below line to not show page blinking
			//gPageCompCondArr = pageTracking.trackingArr;
			gPageCompCondArr = new Array(parseInt(gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[lPageNum].attr("MAXCONDITION")));
		}
	}
	var isVideoPage = gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[lPageNum].attr("ISVIDEO");
	
	if( isVideoPage == "Y" || gIsPageSkillCheck ) {
		//fnHideShowAudioPlayer( true );
	} else {
		//fnHideShowAudioPlayer( false );
	}
	//fnDisableNavigation(gIsPageSkillCheck);
	
	//Hiding nav button for special pages
	if(gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[lPageNum].attr("NAVVISIBLE")=="F"){
		$("#clsBackBtn").css("display","none");
		$("#clsNxtBtn").css("display","none");
	}else{
		$("#clsBackBtn").css("display","block")
		$("#clsNxtBtn").css("display","block")
	}

	if(gIsPageSkillCheck){
		//fnRemoveShellEvents()
	}else{
		//fnAddShellEvents()
	}
	
	var currPgTitle = gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[lPageNum].find("PAGETITLE").text();
	var lessonTitle = gModuleArr[lModNum].Lessons[lLessNum].find("LESSONTITLE").text();
	var topicTitle = gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].find("TOPICTITLE").text();	
	var currPgSrc = gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[lPageNum].attr("PAGESRC");
	
	//$("#pgTitleFrame").html('<span id="spnPgTitleTxt">'+lessonTitle+'<font color="#ffffff"> | </font>'+currPgTitle+'</span>');
	//$("#pgTitleFrame").html('<span id="spnPgTitleTxt">'+lessonTitle+'</span>');
	//$("#pgTitleFrame").html('<span id="spnPgTitleTxt">'+currPgTitle+'</span>');
	if(gModuleArr[gCurrMod].Lessons[gCurrLess].Topics[gCurrTop].Pages[gCurrPage].attr("TITLEVISIBLE")!="F"){
		
		//$("#pgTitleFrame").html('<span id="spnPgTitleTxt">'+topicTitle+' <font color="#8b8b8b">|</font> </span><span id="spnPgTopicTxt">'+currPgTitle+'</span>');

		$("#pgTitleFrame").html('<span id="spnPgTopicTxt"  UNSELECTABLE="on">'+currPgTitle+'</span>');
		
		//$("#TopicTitleFrame").html(topicTitle);
		$("#TopicTitleFrame").html('<span id="spnTopicTitleTxt"  UNSELECTABLE="on">'+topicTitle+'</span>');
		//$("#TopicTitleFrame").html("");		
	}else{
		$("#pgTitleFrame").html("")
	}
	
	//$('#clsPageNumber').html(fGetPageOfPages());
	$("#clsPageNumber").css("display","block")
	$('#clsPageNoDisplay').html("Page"+fGetPageOfPages());
	bAudioDisable = gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[lPageNum].attr("AUDIODISABLE");
	setPlayPauseButtonState(bAudioDisable);

	if(isiPAD)
	{
		setAudioButtonState("true");
		$("#clsAudioOnBtn,#clsAudioOffBtn").addClass("clsAudiobtndiable");
		//$("#clsAudioOnBtn").show();
		//$("#clsAudioOnBtn").css('opacity','1');
		$("#clsAudioOnBtn").css({'visibility':'visible','pointer-events':'none'});
		$("#clsAudioOnBtn").off('click');
	}
	else{
		setAudioButtonState(bAudioDisable);
		setTranscriptButtonState(bAudioDisable);
		setReplayButtonState(bAudioDisable);
	}
		
	
	
	if(gIsPageSkillCheck){
		fnDisablePlayerButton(true);
		fnDesiableNext(true);
		sliderDisable()
		fnEnableForword(false);
		fnEnableReverse(false);
	}else{
		fnDisablePlayerButton(false);		
	}
	//reset page variables.
	manifest = [];
	audioPath = "";
	gAudioId="";
	$(".loadingText").show();
	$(".loadingText").html("Loading Page 0%")
	
	if(!(gCurrPageNum < gTotalPages)){
		$('#clsNxtBtn').css('pointer-events','none');
	}
	else{
		$('#clsNxtBtn').css('pointer-events','auto');
	}
	if(gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[lPageNum].attr("ID")=="M0L1T1P2")
	{
		$('#contentFrame').css('overflow-y','hidden');
	}
	else
	{
		//$('#contentFrame').css('overflow-y','auto');
		$('#contentFrame').css('overflow-y','hidden');
	}
	
	/**comment the below code before creating LMS package**/
	/**commented for resolving IE9 and above images issue on LMS, please refer below code for loading page in Container**/
	$('#contentFrame').load(currPgSrc,function(){
		perCachePageImagesAudio();	// Added to solve CSS loading issue :: Page content gets dump on the screen & then the css get applied which is wrong.						
	});
	
	
	/**uncomment the below code before creating LMS package**/
	/**for resolving IE9 and above images issue on LMS**/
/*	$.get(currPgSrc, {}, function(data, status, xhr) {
		var a = window.location.href;
		var b = a.split("?")[0];
		var c = b.substr(0, b.lastIndexOf("/"))
		var updatedData = data.replace(/pages\/(images|css|js|assets)+/g, c+"/pages/$1");
		$("#contentFrame").html(updatedData);
		//UNSELECTABLE="on"
		$("#contentFrame *").attr("UNSELECTABLE","on")
		perCachePageImagesAudio();
	});*/
	
	//fnEnableForword(true);
	//fnEnableReverse(true);
	
	if(isiPAD)
	{
		
		/*$("#clsAudioOnBtn,#clsAudioOffBtn").addClass("clsAudiobtndiable");
		$("#clsAudioOnBtn").show();
		$("#clsAudioOnBtn").css('opacity','1');	*/
	}
	
	$(".helpHighlight").css("opacity","0");
	$(".helpHighlight").css("visibility","hidden");
	$(".helpHighlight").css("top","14.5%");
	
	//Shweta K: Added below code for disabling slider in required pages
	if(((gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[lPageNum].attr("DISABLESLIDER"))!="undefined") && ((gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[lPageNum].attr("DISABLESLIDER"))!=undefined) && ((gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[lPageNum].attr("DISABLESLIDER"))!=""))
	{
		isSliderDisable = gModuleArr[lModNum].Lessons[lLessNum].Topics[lTopNum].Pages[lPageNum].attr("DISABLESLIDER");
		if(isSliderDisable=="Y")
		{
			isSliderDisable=true;
		}
		else
		{
			isSliderDisable=false;
		}
	}
	else
	{
		isSliderDisable=false;
	}
	
}

function fnDesiableNext(lcase)
{
	if(lcase)
	{
		//disabled the next
		//alert("1:"+lcase);
		$("#clsNxtBtn").removeClass("clsGlowNxtBtn");
		$("#clsNxtBtn").removeClass("clsEnaNxtBtn");
		$("#clsNxtBtn").removeClass("clsBlinkNxtBtn");
		$("#clsNxtBtn").addClass("clsDisNxtBtn");
		$("#clsNxtBtn").unbind("click");
		isNextBtnEnable = false;
	} else {
		//Enabled the next
		$("#clsNxtBtn").removeClass("clsDisNxtBtn");
		$("#clsNxtBtn").addClass("clsEnaNxtBtn");
	
		isNextBtnEnable = true;
		$("#clsNxtBtn").unbind("click");
		$("#clsNxtBtn").click(function(e) {
			fnGetPage("NEXT");
		});
	}
	if(!$("#clsNxtBtn").hasClass("clsGlowNxtBtn")) {
		$(".nextInst").hide();
		/* $('.clsNxtPatch').css('display','none'); */
		//$("#clsNxtBtn").addClass("clsEnaNxtBtn");
	}
	if($("#clsNxtBtn").hasClass("clsGlowNxtBtn")) {
		$("#clsNxtBtn").removeClass("clsEnaNxtBtn");
		$("#clsNxtBtn").addClass("clsDisNxtBtn");
	}
}

function handelEvent(e){
	fnGetPage(e.data);
}

function fnDesiableBack(lcase)
{
	if(lcase)
	{
		$("#clsBackBtn").removeClass("clsEnaBackBtn");
		$("#clsBackBtn").addClass("clsDisBackBtn");		
		$("#clsBackBtn").unbind("click");
		isBackBtnEnable = false;
	} else {
		$("#clsBackBtn").removeClass("clsDisBackBtn");
		$("#clsBackBtn").addClass("clsEnaBackBtn");			
		isBackBtnEnable = true;
		$("#clsBackBtn").unbind("click");
		$("#clsBackBtn").click(function(e) {
			if($("#clsBackBtn").hasClass("clsDisBackBtn")){
				return;
			}
			if( isInActivity ) {
	   			fnReturnToHome();
			}else{		
				fnGetPage("PREV");
			}
		});
	}
}

function fnHidePreloader(){
	$(".clsPreloader").hide();
	isPreloadPlayed	= false;
}
// This function is get called from Into.html which is genrated by HTML5 swiffy1.1.1 plugin in Adobe CS5 >> Commmand
function fnHideIntro(){	 
	fnSetCurrSndObj(null);
	/*$("body").css("background-color","rgb(238,238,238)");*/
	$(".courseIntro").hide();
	//$(".courseIntro").remove();
	//$(".courseIntro").empty();
	$('.gridContainer').css("visibility","visible");
	//fnLoadPage(0, 0, 0, 0);	 // To Load the first page
}
function fnShowPreLoader(){
	isPreloadPlayed	= true;
	$(".clsPreloader").show();
}

function fnSetPageComp(){	
	if( !fnCheckPageCompletion() ) {
		return;
	}	
 	var lPageId = gModuleArr[gCurrMod].Lessons[gCurrLess].Topics[gCurrTop].Pages[gCurrPage].attr("ID")
	fCheckAndAddToList(lPageId,"Page");
	if(fCheckCompletion(gModuleArr[gCurrMod].Lessons[gCurrLess].Topics[gCurrTop],"Topic"))
	{
		var lTopicId = gModuleArr[gCurrMod].Lessons[gCurrLess].Topics[gCurrTop].attr("ID");
		fCheckAndAddToList(lTopicId,"Topic");
		if(fCheckCompletion(gModuleArr[gCurrMod].Lessons[gCurrLess],"Lesson"))
		{
			var lLessonId = gModuleArr[gCurrMod].Lessons[gCurrLess].attr("ID");
			fCheckAndAddToList(lLessonId,"Lesson");
			if(fCheckCompletion(gModuleArr[gCurrMod],"Module"))
			{
				var lModuleId = gModuleArr[gCurrMod].attr("ID");
				fCheckAndAddToList(lModuleId,"Module");
				if (fCheckCompletion(null,"Course"))
				{
					fSetComplete();
				}
			}
		}
	}
	if(IsScrom)
	{
		fnSetCoreData();
		fnSetCompletion();
	}
	//fnProgressBar();
	if(gCurrPageNum < gTotalPages && !gIsPageSkillCheck) {
		//fnGlowNextBtn();
	}
	if(!isNextBtnEnable && gCurrPageNum < gTotalPages && !gIsPageSkillCheck){
		fnDesiableNext(false);
	}
}

//Set Core Data ...
function fnSetCoreData()
{
	//gCompModArr, gCompLessArr, gCompTopArr
	//alert(gCompLessArr )
	var lessData="",topicData="",modData="";
	if(gCompLessArr!="" && gCompLessArr!=undefined)
	{
		lessData = gCompLessArr.join(",")
	}
	if(gCompModArr!="" && gCompModArr!=undefined)
	{
		modData = gCompModArr.join(",")
	}
	if(gCompTopArr!="" && gCompTopArr!=undefined)
	{
		topicData = gCompTopArr.join(",")
	}
	
	//Adding pages topic lessons module that are not completed.....
	lPagesArrDummy = fGetNonCompletedTopicPages();
	lTopicsArrDummy = fGetNonCompletedLessonTopics();
	lLessonsArrDummy = fGetNonCompletedModuleLessons();
	//+fCreateObjToArr(gPageTrackingArr)
	var _trackedData = new Array()
	for(var i=0; i<gPageTrackingArr.length; i++)
	{
		_trackedData[i] =gPageTrackingArr[i].id + "$" + gPageTrackingArr[i].trackingArr;
	}
	
	//Code for suspend data
	/*var assessmentStr = ""
	for(var i=0; i<assessmentArray.length; i++){
		assessmentStr += assessmentArray[i].aCurrentQuestion+",";
		if(i==assessmentArray.length-1){
			assessmentStr += assessmentArray[i].isCorrect
		}else{
			assessmentStr += assessmentArray[i].isCorrect+"$"
		}
	}*/
	//	
	
	//var dataSend = lPagesArrDummy.join(",") + "#" + lTopicsArrDummy.join(",") + "#" + lLessonsArrDummy.join(",") + "#" + modData + "#" + _trackedData.join("|");
	var dataSend = gCompPageArr.join(",") + "#" + gCompTopArr.join(",") + "#" + gCompLessArr.join(",") + "#" + gCompModArr + "#" + gLabVisitedArr.join(",");
	
	BVScorm_setcoredata(dataSend)
}

//Functions to calculate the non completed pages topics and lessons.....

//function for non complete topic pages 
function fGetNonCompletedTopicPages()
{
	// Block to add pages which does not belong to any completed topic
	var lPagesArrDummy = new Array();
	var lPagesArrForCompletedTopics = new Array();
	
	for (var i=0;i<gCompTopArr.length;i++){
		var lTopicObj = fGetObjFromID(gCompTopArr[i],"Topic");
		for (var k=0;k<lTopicObj.Pages.length;k++){
			lPagesArrForCompletedTopics[lPagesArrForCompletedTopics.length] = lTopicObj.Pages[k].attr("ID");
		}
	}	
	
	for (var i=0;i<gCompPageArr.length;i++){
		var bFound = false;
		for (var j=0;j<lPagesArrForCompletedTopics.length;j++){
			if (lPagesArrForCompletedTopics[j] == gCompPageArr[i]){
				bFound = true;
				break;
			}
		}
		if (!bFound){
			lPagesArrDummy[lPagesArrDummy.length] = gCompPageArr[i]
		}
	}
	return lPagesArrDummy;
	// Block ends here
} 

//Function for non completed topic in lessons...
function fGetNonCompletedLessonTopics()
{
	// Block to add topics which does not belong to any completed lesson
	var lTopicsArrDummy = new Array();
	var lTopicsArrForCompletedLessons = new Array();
	
	for (var i=0;i<gCompLessArr.length;i++){
		var lLessonObj = fGetObjFromID(gCompLessArr[i],"Lesson");
		for (var k=0;k<lLessonObj.Topics.length;k++){
			lTopicsArrForCompletedLessons[lTopicsArrForCompletedLessons.length] = lLessonObj.Topics[k].attr("ID");
		}
	}	
	
	for (var i=0;i<gCompTopArr.length;i++){
		var bFound = false;
		for (var j=0;j<lTopicsArrForCompletedLessons.length;j++){
			if (lTopicsArrForCompletedLessons[j] == gCompTopArr[i]){
				bFound = true;
				break;
			}
		}
		if (!bFound){
			lTopicsArrDummy[lTopicsArrDummy.length] = gCompTopArr[i]
		}
	}
	return lTopicsArrDummy;
	// Block ends here
}

//function for non completed lessons in modules...
function fGetNonCompletedModuleLessons()
{
// Block to add lessons which does not belong to any completed modules
	var lLessonsArrDummy = new Array();
	var lLessonsArrForCompletedModules = new Array();
	
	for (var i=0;i<gCompModArr.length;i++){
		var lModuleObj = fGetObjFromID(gCompModArr[i],"Module");
		for (var k=0;k<lModuleObj.Lessons.length;k++){
			lLessonsArrForCompletedModules[lLessonsArrForCompletedModules.length] = lModuleObj.Lessons[k].attr("ID");
		}
	}	

	for (var i=0;i<gCompLessArr.length;i++){
		var bFound = false;
		for (var j=0;j<lLessonsArrForCompletedModules.length;j++){
			if (lLessonsArrForCompletedModules[j] == gCompLessArr[i]){
				bFound = true;
				break;
			}
		}
		if (!bFound){
			lLessonsArrDummy[lLessonsArrDummy.length] = gCompLessArr[i]
		}
	}
	return lLessonsArrDummy;
	// Block ends here	
}


//Completion of module....
function fSetComplete()
{
	BVScorm_complete();
}

function fnCheckCourseCompletion(){
	
}

function fnCheckPageComplection(pageID)
{
	for(var i=0;i<gCompPageArr.length;i++)
	{
		if(gCompPageArr[i]==pageID)
		{
			return true;
		}
	}
	return false;
}

function fnSetCompletion(){
	var moduleCounter, lessonCounter, topicCounter, pageCounter, totalPageCounter;
	moduleCounter = 0;
	totalPageCounter = 0;
	oXML.find("MODULE").each(function() {
		lessonCounter = 0;
		$(this).find("LESSON").each(function() {
			topicCounter = 0;
			$(this).find("TOPIC").each(function() {
				pageCounter = 0;
				$(this).find("PAGE").each(function() {
					pageCounter++;
					totalPageCounter++;
				});
				topicCounter++;
			});
			lessonCounter++;
		});
		moduleCounter++;
	});
}

function fnPauseAudio(){

	bAudioPlaying = true;
	if(videoObjectId == null || videoObjectId == undefined || videoObjectId == ''){
		playPauseAudio();
	}else{
		if(videoPlaying){
			fnPauseVideo();
			/*$('#clsPlayPauseBtn').removeClass("clsPause");
			$('#clsPlayPauseBtn').addClass("clsPlay");*/
		}else{
			videoPlaying=true;//*added to solve the issue when video paused and menu clicked, video was playing*/
			playPauseAudio();
		}
	}
	
}

function fnPlayAudio(){	
	if(videoObjectId == null || videoObjectId == undefined || videoObjectId == ''){
		if(!isPaused)
		{
			bAudioPlaying = false;
			//masterTimeline.play();
			playPauseAudio();
			//fnPlayVideo();
			return;
		}
	}
	if(videoPlaying){
		if(videoPausedBefore){
			
		}else{
			fnPlayVideo();
		}
	}else{
		if(!isPaused)
		{
			bAudioPlaying = false;
			masterTimeline.play();
			playPauseAudio();
			//fnPlayVideo();
		}
	}	
}
// -----------------------------
// -----------------------------
// For Video stop and play
// -----------------------------
var videoObjectId
var videoPausedBefore = false;
var audioControlFromPlayer = false;
//setVideoObject called from page level to set video object
function setVideoObject(videoId){
	if(videoId == ""){
		return;
	}
	videoObjectId = videoId;
	videoPausedBefore = false;
	//video mute button control
	var tempStr = $("#clsAudioOffBtn").css("display")
	var videoObj = document.getElementById(""+videoObjectId);
	if( tempStr != "none"){
		videoObj.muted = true;
	}
	videoObj.addEventListener('volumechange', function(e) 
	{
		if(audioControlFromPlayer){
			audioControlFromPlayer = false;
			return;
		}
		if(videoObj.muted){
			$("#clsAudioOnBtn").css("display","none");
			$("#clsAudioOffBtn").css("display","inline");
			isAudioEnable = false;
			bAudioMute = true
		}else{
			$("#clsAudioOffBtn").css("display","none");
			$("#clsAudioOnBtn").css("display","inline");
			isAudioEnable = true;
			bAudioMute = false
		}
	})
	
	//$('#'+videoObjectId).
// below code resolves mac safari full screen exit player alignment issue by sachin 
	$('#'+videoObjectId).bind('webkitfullscreenchange mozfullscreenchange fullscreenchange', function(e) {
    var state = document.fullScreen || document.mozFullScreen || document.webkitIsFullScreen;
    var event = state ? 'FullscreenOn' : 'FullscreenOff';    
	if(event=="FullscreenOff")
	resizeFrame();
});
}
function fnPauseVideo(){
	//alert("fnPauseVideo()");	
	videoObjectId = document.getElementById("myVideo");
	if(videoObjectId){
		  if(isiPAD){
			//*-*-----------------------------
			//Added for iPAD. iPAD keep video control & unable to clik on menu || exit yes no Button		
			$("video").removeAttr('controls');
		    }
		if(videoObjectId.paused){
			videoPausedBefore = true
		}else{
			videoPausedBefore = false
		}
		if(!videoObjectId.ended && !videoObjectId.paused){
			videoObjectId.pause();
			$('#clsPlayPauseBtn').addClass("clsPlay");
			$('#clsPlayPauseBtn').removeClass("clsPause");
			$('#clsPlayPauseBtn').find("span").html("PLAY");
			
		}
	}
}
function fnPlayVideo(){
	videoObjectId = document.getElementById("myVideo");
	if(videoObjectId){
		if(isiPAD){
			//*-*-----------------------------
			//Added for iPAD. iPAD keep video control & unable to clcik on menu || exit yes no Button
			// $("video").attr("controls", true);
		}	
		if(videoPausedBefore){
			videoPausedBefore = false
		}else{
			if(!videoObjectId.ended && videoObjectId.paused && !videoPausedBefore){
				videoObjectId.play();
				$('#clsPlayPauseBtn').removeClass("clsPlay");
				$('#clsPlayPauseBtn').addClass("clsPause");
				$('#clsPlayPauseBtn').find("span").html("PAUSE");
				
			}
		}
	}
}
// -----------------------------

function fGetPageOfPages()
{

	if(gModuleArr[gCurrMod].Lessons[gCurrLess].Topics[gCurrTop].Pages[gCurrPage].attr("ID") == "M0L35T1P3" || gModuleArr[gCurrMod].Lessons[gCurrLess].Topics[gCurrTop].Pages[gCurrPage].attr("ID") == "M0L35T1P2"){
		gCurrPageNum = 35;
	}
	
	if(gCurrPageNum<10)
	{
		if(gTotalPages<10)
			return " 0" +(gCurrPageNum)+" of 0"+(gTotalPages);
		else
			return " 0" +(gCurrPageNum)+" of "+(gTotalPages);
	}else{
		return " " +(gCurrPageNum)+" of "+(gTotalPages);
	}
}

function fGet2DigitNo(lNo)
{
	if(lNo<10)
	{
		return "0"+lNo;
	}
	else
	{
		return lNo;
	}
}

//checking for bookmark
function fnCheckForBookMark()
{
	//alert(lesson_location)
	if(IsScrom)
	{
		//For Visited Pages ... 
		if(suspend_data!="" && suspend_data!=undefined)
		{
			var lArrTemp = suspend_data.split("#");
			if(lArrTemp[0]!="" && lArrTemp[0]!=undefined)
			{
				gCompPageArr = new Array();
				gCompPageArr = lArrTemp[0].split(",");
			}
			if(lArrTemp[1]!="" && lArrTemp[1]!=undefined)
			{
				gCompTopArr = new Array();
				gCompTopArr = lArrTemp[1].split(",");
			}
			if(lArrTemp[2]!="" && lArrTemp[2]!=undefined)
			{
				gCompLessArr = new Array();
				gCompLessArr = lArrTemp[2].split(",");
			}
			
			if(lArrTemp[3]!="" && lArrTemp[3]!=undefined)
			{
				gCompModArr = new Array();
				gCompModArr = lArrTemp[3].split(",");
			}
			/*if(lArrTemp[4]!="" && lArrTemp[4]!=undefined)
			{
				var _trackedData = lArrTemp[4].split("|")
				for(var i=0;i<_trackedData.length;i++){
					var _temp = new Object();
					_temp.id = _trackedData[i].split("$")[0];
					_temp.trackingArr = _trackedData[i].split("$")[1].split(",");
					gPageTrackingArr.push(_temp);
				}
			}*/
			if(lArrTemp[4]!="" && lArrTemp[4]!=undefined){
				gLabVisitedArr = new Array();
				gLabVisitedArr = lArrTemp[4].split(",");
				for(var i=0; i<gLabVisitedArr.length; i++){
					gLabVisitedArr[i] = Number(gLabVisitedArr[i]);
				}
			}
			
			/* *********** */
			// Block to set all pages based on lesson, topic, module completion...
			for (var i=0;i<gCompModArr.length;i++){
				var lModuleObj = fGetObjFromID(gCompModArr[i],"Module");
				for (var k=0;k<lModuleObj.Lessons.length;k++){
					fCheckandAppendToArr(gCompLessArr,lModuleObj.Lessons[k].attr("ID"));
				}
			}
		
			for (var i=0;i<gCompLessArr.length;i++){
				var lLessonObj = fGetObjFromID(gCompLessArr[i],"Lesson");
				for (var k=0;k<lLessonObj.Topics.length;k++){
					fCheckandAppendToArr(gCompTopArr,lLessonObj.Topics[k].attr("ID"));
				}
			}
			
			for (var i=0;i<gCompTopArr.length;i++){
				var lTopicObj = fGetObjFromID(gCompTopArr[i],"Topic");
				for (var k=0;k<lTopicObj.Pages.length;k++){
					fCheckandAppendToArr(gCompPageArr,lTopicObj.Pages[k].attr("ID"));
				}
			}	
			
			/*var lval;
			
			gAssessmentAchievedScore = ( (lval = BVScorm_getscore()) != -1 ) ? lval : 0;

			gIsAssessmentCompleted = (gAssessmentAchievedScore>=gAssessmentPassScore);*/
			// Block ends
			
		}else{
			gCompPageArr = new Array();
			gCompModArr = new Array(); 
			gCompLessArr = new Array();
			gCompTopArr = new Array();
			gLabVisitedArr = new Array();
		}
		
		if(lesson_location!="" && lesson_location != undefined)
		{
			isBookMarkPopupShown = true;
			//Here come Bookmark msg
			lesson_location = "";
			/*if (window.confirm("Do you want to go to the last visited page?") != true){
				lesson_location = "";
			}else{
				lesson_location = lesson_location;
			}*/
		} else {
			//fnLoadPage(gCurrMod, gCurrLess, gCurrTop, gCurrPage);
		}
	} else {
			gCompPageArr = new Array();
			gCompModArr = new Array(); 
			gCompLessArr = new Array();
			gCompTopArr = new Array();
			gLabVisitedArr = new Array();
	}
}
function fnMute(){
	$("#clsUnMuteBtn").show();
	$("#clsMuteBtn").hide();
	$('#jquery_jplayer_1').jPlayer("mute");
}
function fnSoundUnMute(){
	$("#clsUnMuteBtn").hide();
	$("#clsMuteBtn").show();
	$('#jquery_jplayer_1').jPlayer("unmute");
}

//Complition functions...
function fCheckAndAddToList(lIdentifier, lCase)
{
	if(lCase=="Page")
	{
		fCheckandAppendToArr(gCompPageArr,lIdentifier)
	}
	else if (lCase=="Topic")
	{
		fCheckandAppendToArr(gCompTopArr,lIdentifier)
	}
	else if (lCase=="Lesson")
	{
		fCheckandAppendToArr(gCompLessArr,lIdentifier)
	}
	else if (lCase=="Module")
	{
		fCheckandAppendToArr(gCompModArr,lIdentifier)
	}
}

function fCheckandAppendToArr(lArr,lIdentifier)
{
	var exists=false
	//alert(lArr);
	for (var i=0;i<lArr.length;i++)
	{
		if (lArr[i]==lIdentifier)
		{
			exists=true
			break;
		}
	}
	if (!exists){
		lArr[lArr.length]=lIdentifier
	}
}
function fExistInArr(lArr,lIdentifier)
{
	var exists=false
	//alert(lArr);
	for (var i=0;i<lArr.length;i++)
	{
		if (lArr[i]==lIdentifier)
		{
			exists=true
			break;
		}
	}
	return exists;
}
function fCheckPageCompletion(lIdentifier)
{
	var exists=false
	for (var i=0;i<gCompPageArr.length;i++)
	{
		if (gCompPageArr[i]==lIdentifier)
		{
			exists=true
			break;
		}
	}
	return exists;
}
function fCheckPageVisited(id,lCase)
{

	switch(lCase)
	{
		case "Page":
			for(var i=0;i<gCompPageArr.length;i++)
			{
				if(gCompPageArr[i]==id)
				{
					return true;
				}
			}
			return false;
	}
}

function fCheckCompletion(lObj,lCase)
{
	switch(lCase)
	{
		case "Page":
			for(var i=0;i<gCompPageArr.length;i++)
			{
				if(gCompPageArr[i]==lObj.attr("ID"))
				{
					return true;
				}
			}
			return false;
			
		case "Topic":
			return (lObj.Pages.length<= (fGetCompleteElementCount(lObj.Pages, gCompPageArr)));

		case "Lesson":
			return (lObj.Topics.length <= (fGetCompleteElementCount(lObj.Topics, gCompTopArr)));
		case "Module":
			return (lObj.Lessons.length <= (fGetCompleteElementCount(lObj.Lessons, gCompLessArr)));
		case "Course":
			return (gModuleArr.length <= (fGetCompleteElementCount(gModuleArr, gCompModArr)));
	}
}

function fGetCompleteElementCount(lArr1, lArr2)
{
	var lCount=0
	for (var i=0;i<lArr1.length;i++)
	{
		for (var j=0;j<lArr2.length;j++)
		{
			if (lArr2[j]==lArr1[i].attr("ID"))
			{
				lCount++;
			}
		}
	}
	return lCount;
}

//function for getting objects from there IDS....
function fGetObjFromID(lId,lCase)
{
	var lArrLessons;
	var lArrTopics;
	var lArrPages;
	switch(lCase)
	{
		case "Page":
			for(var i=0;i<gModuleArr.length;i++)
			{
				lArrLessons = gModuleArr[i].Lessons;
				for(var j=0;j<lArrLessons.length;j++)
				{
					lArrTopics = lArrLessons[j].Topics;
					for(var k=0;k<lArrTopics.length;k++)
					{
						lArrPages=lArrTopics[k].Pages;
						for(var l=0;l<lArrPages.length;l++)
						{
							if(lArrPages[l].attr("ID")==lId)
							{
								return lArrPages[l];
							}
						}
					}
				}
			}
			return null;

		case "Topic":
			for(var i=0;i<gModuleArr.length;i++)
			{
				lArrLessons = gModuleArr[i].Lessons;
				for(var j=0;j<lArrLessons.length;j++)
				{
					lArrTopics = lArrLessons[j].Topics;
					for(var k=0;k<lArrTopics.length;k++)
					{
						if(lArrTopics[k].attr("ID")==lId)
						{
							return lArrTopics[k];
						}
					}
				}
			}
			return null;

		case "Lesson":
			for(var i=0;i<gModuleArr.length;i++)
			{
				lArrLessons = gModuleArr[i].Lessons;
				for(var j=0;j<lArrLessons.length;j++)
				{
					if(lArrLessons[j].attr("ID")==lId)
					{
						return lArrLessons[j];
					}
				}
			}
			return null;

		case "Module":
			for(var i=0;i<gModuleArr.length;i++)
			{
				if(gModuleArr[i].attr("ID")==lId)
				{
					return gModuleArr[i];
				}
			}
			return null;
	}
}

//For Page Pre Loading Audio images and all.....
function perCachePageImagesAudio(){
	$(".clsPreloader").css("background-color","rgba(255,255,255,0.5)")
	if(manifest.length>0 && manifest != undefined){
		
		loader=null;
		/*loader = new createjs.LoadQueue(true);
		loader.on("complete", handlePageComplete);
		loader.on("fileload", handlePageFileLoad);
		loader.loadManifest(manifest, true);*/
		fnCreateManifestCache(manifest, handlePageComplete)
	}else{
		if( _currAudioPlayingPath == null ) {
			fnHidePreloader();
		} else {
			initAudioPlayer(_currAudioPlayingPath);
		}
	}
}

function handlePageFileLoad(event) {
	var item = event.item; // A reference to the item that was passed in to the LoadQueue
	//var type = item.type;
	var percent
	if(isNaN(event.id)){
		percent = 0;
	}else{
		percent = Math.round((Number(event.id)+1)*100/manifest.length)
	}
	if(isNaN(percent)){
		percent = 0;
	}
	if(percent > 100 ){
		percent = 99;
	}
	$(".loadingText").html("Loading Page "+percent+"%")
 }
function handlePageComplete()
{
	fnHidePreloader();
	if( audioPath == null ||  audioPath == "") {
		fnUpdatePageCompletionCounter(0);
	} else {
		//initAudioPlayer(audioPath);
		gAudioId="startAudio";
		initializeJplayer(audioPath);
	}
	setTimeout(function(){resizeFrame();},200);
}
function fnPlayItemAudio(gCurrentIndex) {
		audioindex=(gCurrentIndex);
		gAudioId=(gCurrentIndex);
		//hidePopupElement()
		fnResetCurrentCue();			
		updateContentArray = eval("popupContentArray"+(gCurrentIndex));
		fnHideShowAudioPlayer( false );		
		initializeJplayer(gItemAudioPath[gCurrentIndex]);	
}	
function fnTranscript() {
	if($("#transcriptBtn").hasClass("clsTransBtnDisable")){
		return;
	}
	if(isTransEnable){
		$("#transcriptBtn").removeClass("clsTransOffBtn");
		$("#transcriptBtn").addClass("clsTransOnBtn");
		$("#transcriptBtn span").html("TRANSCRIPT ON");
		$("#transcript_divider").hide();
		fnhideTranscript();
		isTransEnable = false;		
	}else{
		$("#transcriptBtn").removeClass("clsTransOnBtn");
		$("#transcriptBtn").addClass("clsTransOffBtn");	
		$("#transcriptBtn span").html("TRANSCRIPT OFF");
		$("#transcript_divider").show();
		fnshowTranscript();
		isTransEnable = true;
	}
}

function fnshowTranscript() {
	$("#id_transcriptBox").show();
	document.getElementById('id_transcriptBox').style.visibility='visible'
	/*$(".ui-widget-content").data("left", $(".ui-widget-content").position().left).data("top", $(".ui-widget-content").position().top);*/
	$("#id_transcriptBox").animate({
        "left": $("#id_transcriptBox").data("left"),
        "top": $("#id_transcriptBox").data("top")
    });
}

function fnhideTranscript() {
	$("#id_transcriptBox").animate({
        "left": $("#id_transcriptBox").data("left"),
        "top": $("#id_transcriptBox").data("top")
    });
	$("#id_transcriptBox").hide();
	document.getElementById('id_transcriptBox').style.visibility='hidden';
}

function fnSoundOnOff() {
	
	if($("#clsAudioOnBtn").css("opacity") < 1){
		return;
	}
	if(!bAudioMute) {
		/* document.getElementById('id_transcriptBox').style.visibility = 'visible';
		$("#id_transcriptBox").show();
		$("#transcriptBtn").removeClass("clsTransOnBtn");		
		$("#transcriptBtn").addClass("clsTransOffBtn");
		$("#transcriptBtn span").html("TRANSCRIPT OFF");
		isTransEnable = true; */
		if(!bFlashFallbackActive) {
			audioObjRef.muted = true;
		}else {
			fallbackFlashRef.muteUnmuteAudio(0);
		}
		$("#clsAudioOnBtn").css("display","none");
		$("#clsAudioOffBtn").css("display","inline");
		isAudioEnable = false;
	} else {
		if(!bFlashFallbackActive) {
			audioObjRef.muted = false;
		} else {
			fallbackFlashRef.muteUnmuteAudio(1);
		}			
		$("#clsAudioOffBtn").css("display","none");
		$("#clsAudioOnBtn").css("display","inline");
		isAudioEnable = true;
	}
	
	try {
		var videoObj = document.getElementById(""+videoObjectId);
		if( videoObj ) {
			if(!bAudioMute) {
				videoObj.muted = true;
			} else {
				videoObj.muted = false;
			}
		}
	} catch(e) {
	}
	
	bAudioMute = !(bAudioMute);
}

function fnSoundOn() {
	//$("#jquery_jplayer_1").jPlayer("volume", 1);
}

function fnSoundOff() {
	//$("#jquery_jplayer_1").jPlayer("volume", 0);
}

function playerToggleAciteClass() {
	$("#clsNxtBtn").toggleClass("activcls");
	$("#clsAudioOffBtn").toggleClass("activcls");
	$("#clsAudioOnBtn").toggleClass("activcls");
	$("#clsExitBtn").toggleClass("activcls");
	$("#clsHelpBtn").toggleClass("activcls");
	$("#clsMnuBtn").toggleClass("activcls");
	$("#clsGlosBtn").toggleClass("activcls");
	
	
	$("#clsRefBtn").toggleClass("activcls");	
	$("#clsBackBtn").toggleClass("activcls");
	$("#popupClose").toggleClass("activcls");
	$("#clsReplay").toggleClass("activcls");
	$("#transcriptBtn").toggleClass("activcls");		
	$("#clsRevBtn").toggleClass("activcls");
	$("#clsForwardBtn").toggleClass("activcls");
}

//Audio Sync functionality
function UpdateTheTime(time){


}
//video Sync functionality
function UpdateTheVideoTime(time){
	if(currCue>= updateContentArray.length){
		return;
	}
	if(time> (Number(updateContentArray[currCue].time))){
		if(updateContentArray[currCue].transcript != "" && updateContentArray[currCue].transcript!= undefined){
			showTranscript(updateContentArray[currCue].transcript);
		}
		
		currCue++;
	}
}
//Audio Sync functionality
function UpdateTheTimeVideo(time) {
	//currCue	
	if(currCueVid >= updateContentArrayVideo.length){
		return;
	}
	if(time > (Number(updateContentArrayVideo[currCueVid].time))) {
		//Call function if any e.g. fnAudioFinishPageComp() function is called at end of audio
		if(updateContentArrayVideo[currCueVid].event !="" && updateContentArrayVideo[currCueVid].event!= undefined){
			eval(updateContentArrayVideo[currCueVid].event)
		}
	}
}
function showTranscript(str) {
	$("#transcripttext").html(str);
}

function hideDiv(str, showStr,eff){
	var tempArray = [];
	if(str.indexOf(",")>-1){
		tempArray = str.split(",");
	}else{
		tempArray[0]= str
	}
	for(var i=0; i<tempArray.length; i++){
		if(eff=="noeffect")
		{
			if(tempArray[i]==".helpHighlight"){
				$(tempArray[i]).css("display","none");
			}else{
				$(tempArray[i]).css("visibility","hidden");
			}
			if(showStr != "" && showStr != undefined){
				showDiv(showStr,eff);
			}
		}
		else if(eff=="scale")
			{
				//$(tempArray[i]).hide( "scale",{percent: 100, direction: 'both' }, 2000 );
				//$(tempArray[i]).toggle( "scale" );
				$(tempArray[i]).animate({opacity:0},200,function(){
			if(tempArray[i]==".helpHighlight"){
				$(tempArray[i]).css("display","none");
			}else{
				$(tempArray[i]).css("visibility","hidden");
			}
			if(showStr != "" && showStr != undefined){
				showDiv(showStr,eff);
			}					
		});
			}
		else{
			
		$(tempArray[i]).css("visibility","hidden");
		$(tempArray[i]).css("opacity",'0');	
		
		}
	}
}
function carryDiv(str){
	
	var tempArray = [];
	if(str.indexOf(",")>-1){
		tempArray = str.split(",");
	}else{
		tempArray[0]= str
	}
	for(var i=0; i<tempArray.length; i++){
		//fraud for help highligh
		//if(tempArray[i]==".helpHighlight"){
			
		//$(tempArray[i]).css("display","inline");
		//}else{

			//$(tempArray[i]).css("visibility","visible");
			//$(tempArray[i]).css("opacity",'1');
			
				$(tempArray[i]).css("visibility","visible");
				$(tempArray[i]).css("opacity",'1');		
		
			//$(tempArray[i]).css("opacity","0");
			//TweenLite.to($(tempArray[i]), 0.5, {opacity:1});
			
		//}
	}
}
function showDiv(str,effect){

	var tempArray = [];
	if(str.indexOf(",")>-1){
		tempArray = str.split(",");
	}else{
		tempArray[0]= str
	}
	for(var i=0; i<tempArray.length; i++){
		//fraud for help highligh
		if(tempArray[i]==".helpHighlight"){
			$(tempArray[i]).css("display","inline");
		}else{
			
			$(tempArray[i]).css("visibility","visible");
			
			if(effect=="noeffect")
			{
				//TweenLite.from($(tempArray[i]), .3, {alpha:0});
				//$(tempArray[i]).css("opacity","1");
			}
			else if(effect=="scale")
			{
				TweenLite.to($(tempArray[i]), 0, {scaleX:0, scaleY:0});
				TweenLite.to($(tempArray[i]), 0.5, {scaleX:1, scaleY:1});
			}
			else if(effect=="slideLeft")
			{
			//$(tempArray[i]).css("opacity","0");
			var t=(Number($(tempArray[i]).position().left)+10)+"px"
			
			TweenLite.from($(tempArray[i]), 0.5, { left: t,opacity:0});
			}
			else if(effect=="slideRight")
			{
			//$(tempArray[i]).css("opacity","0");
			var t=(Number($(tempArray[i]).position().left)-10)+"px"
			TweenLite.from($(tempArray[i]), 0.5, { left: t,opacity:0});
			}
			else if(effect=="slideBottom")
			{
			//$(tempArray[i]).css("opacity","0");
			var t=(Number($(tempArray[i]).position().top)-10)+"px"
			TweenLite.from($(tempArray[i]), 0.5, { top: t,opacity:0});
			}
			else if(effect=="slideTop")
			{
			//$(tempArray[i]).css("opacity","0");
			var t=(Number($(tempArray[i]).position().top)+10)+"px"
			TweenLite.from($(tempArray[i]), 0.5, { top: t,opacity:0});
			}
			else{
			$(tempArray[i]).css("opacity","0");
			TweenLite.to($(tempArray[i]), 0.5, {opacity:1});
			
			//$(tempArray[i]).animate({opacity:1},200);
				
			}
			
		}
	}
}

function fnAnimateElement(element, animtype, timer, hint, hinttype){
	var animArray;
	var animTypeArray;
	var temp1 = {}
		if (animtype != "" && animtype != undefined) {
			animTypeArray = animtype.split(",")
			for(var i=0;i<animTypeArray.length;i++){
				animArray = animTypeArray[i].split(":")
				temp1[animArray[0]] = animArray[1];
			}
			if(timer != undefined || timer != ""){
				$(element).animate(temp1, 1000,"",
				function() {
					fnElementCallBack(hint, hinttype);
				});
			}else{
				$(element).animate(temp1, 500,"",
				function() {
					fnElementCallBack(hint, hinttype);
				});
			}
		}	
	
}

function fnElementCallBack(hint, hinttype)
{	
	var animArray;
	var animTypeArray;
	var temp1 = {};
	if (hinttype != "" && hinttype != undefined) {	
		animTypeArray = hinttype.split(",")
		for(var i=0;i<animTypeArray.length;i++){
			animArray = animTypeArray[i].split(":")
			temp1[animArray[0]] = animArray[1];
		}		
		showDiv(hint);
		$(hint).css(temp1);
	}
}

function fnSetCurrSndObj(_mp3) {
	if(typeof(audioObjRef) != "string"){
		audioObjRef.pause();
		audioObjRef.setAttribute('src', null);
		audioObjRef.src = '';
		//resetSlider();
		onTimelineEnd();
		$("#audioplayer").attr("src","")
		//audioObjRef.load();
	}
	_currAudioPlayingPath = null;
	bAudioCompleted = true;
	bAudioPlaying = false;
}

	var isTouchDevice= (/ipad|android/i.test(navigator.userAgent.toLowerCase()));
function checkIpadAudio(){
	if(iPadAudioPlayed) {
		return
	}				
	/*if(isTouchDevice)
	{
		ver = iOSversion();
			var $a = $('<a href="#" id="fakeClick"  style="position: absolute; top:40%;left:40%;z-index: 11000;"><img src="media/images/play_btn.png" /></a>');
			$(".loadingText").hide();
			$a.bind("click", function(e) {
				e.preventDefault();				
				iPadAudioPlayed = true
				$('#jquery_jplayer_1').jPlayer("play")
				initializeJplayer(audioPath);
				$("#dummyBtn1").remove()
				audioObjRef.pause();
				fnShowPreLoader();
				$(".loadingText").show();
				perCacheImagesAudio()
			});
			$("#dummyBtn1").append($a);
	}else{
		$("#dummyBtn1").remove()
		iPadAudioPlayed = true
		perCacheImagesAudio()
	}*/
	$("#dummyBtn1").remove()
	iPadAudioPlayed = true
	perCacheImagesAudio()
}


function initializeJplayer(audioPath) {
	fnSetCurrSndObj(audioPath)
	if(!iPadAudioPlayed){
		checkIpadAudio();
	}
	_currAudioPlayingPath = audioPath;
	initAudioPlayer(audioPath);
	/*if((iOS)&&(audioPath != null)) {
		initAudioPlayer(audioPath);
	}*/
}

function fnEnableForword(status){
	if(!status){
		/* $("#clsForwardBtn").css({cursor:"default"});
		$("#clsForwardBtn").unbind("click");
		$("#clsForwardBtn").css({opacity:'0.5'}); */
		$("#clsForwardBtn").removeClass("classForwardBtn");
		$("#clsForwardBtn").addClass("clsForwardBtnDisable");
	}else{
		$("#clsForwardBtn").removeClass("clsForwardBtnDisable ");
		$("#clsForwardBtn").addClass("classForwardBtn");
		/* $("#clsForwardBtn").css({cursor:"pointer"});		
		$("#clsForwardBtn").bind("click",function(e){
			fnForwardSound();
		});
		$("#clsForwardBtn").css({opacity:'1'}); */
	}
}
function fnEnableReverse(status){
//alert("hi");
	if(!status){
		/* $("#clsRevBtn").css({cursor:"default"});
		$("#clsRevBtn").unbind("click");
		$("#clsRevBtn").css({opacity:'0.5'}); */
		$("#clsRevBtn").removeClass("classRevBtn");
		$("#clsRevBtn").addClass("clsRevBtnDisable");
	
	}else{
		$("#clsRevBtn").removeClass("clsRevBtnDisable");
		$("#clsRevBtn").addClass("classRevBtn");
		/* $("#clsRevBtn").css({cursor:"pointer"});		
		$("#clsRevBtn").bind("click",function(e){	
			fnRevSound();
		});
		$("#clsRevBtn").css({opacity:'1'}); */
	}
}

function blinkGlwBtn(){		
	$('.clsGlowNxtBtn').toggleClass('clsBlinkNxtBtn');
	
}

function fnAudioFinishPageComp() {

//fnEnableForword(false),fnEnableReverse(false);

	if(gCurrPageNum < gTotalPages)
	{
		fnGlowNextBtn();
		//checkblinkGlwBtn = setInterval(blinkGlwBtn, 500);
	}
	//$("#clsNxtBtn").removeClass("clsEnaNxtBtn");
	fnDisablePlay();	
	if(iOS) {
		isAudioStreamPlaying = false;
		$("#jplayerPlay").removeClass("jp-play");
		$("#jplayerPlay").addClass("jp-play-deactive");	
		//fnSetCurrSndObj(null);
		fnSetPageComp();
	}
}
function fnGlowNextBtn() {
	//$(".nextInst").show();
	$("#clsNxtBtn").removeClass("clsDisNxtBtn");		
	$("#clsNxtBtn").removeClass("clsEnaNxtBtn") 
	$("#clsNxtBtn").addClass("clsGlowNxtBtn");
	//checkblinkGlwBtn = setInterval(blinkGlwBtn, 500);
}

function iOSversion() {
  if (/iP(hone|od|ad)/.test(navigator.platform)) {
    // supports iOS 2.0 and later: <http://bit.ly/TJjs1V>
    var v = (navigator.appVersion).match(/OS (\d+)_(\d+)_?(\d+)?/);
    return [parseInt(v[1], 10), parseInt(v[2], 10), parseInt(v[3] || 0, 10)];
  }
}	
function highlightHelp() {
	$("#clsHelpBtn").addClass("highlight");
}
function removeHighlightHelp() {
	$("#clsHelpBtn").removeClass("highlight");
}


/* Nikhil A. */
/****************************************************************/
function fnResetCurrentCue() {
	currCue = 0;
}

function fnUpdatePageCompletionCounter( index ) {
	if( index >= 0 ) {
		gPageCompCondArr[index] = 1;
		pageTracking.trackingArr = gPageCompCondArr;
	}
	fnSetPageComp();
	
	/*setPlayPauseButtonState("TRUE");
	setTranscriptButtonState("TRUE");
	setAudioButtonState("TRUE");*/
}

function fnCheckPageCompletion() {
	var isPageCompleted = true;	
	for(var i = 0; i < gPageCompCondArr.length; i++ ) {
		if ( gPageCompCondArr[i] != 1 ) {
			isPageCompleted = false;
		} 
	}
	return isPageCompleted;
}

function fnAudioProgressBar(currTime, totalTime){
	$('.progressToolTip').attr('data', fnAudioProgressTime(currTime, totalTime));
	var perDone = Math.round((currTime/totalTime)*100);
	
	if((navigator.userAgent.match(/iPhone/i)) || (navigator.userAgent.match(/iPod/i)) || (navigator.userAgent.match(/iPad/i))){
		if(perDone>94){
			perDone=100;
		}
	}
	
	if (jQuery.browser.msie && parseInt(jQuery.browser.version, 10) == 9) 
	{
		if(perDone>95){
			perDone=100;
		}
	}
	if(!isNaN(perDone))
	{
		$( "#progressbar" ).progressbar({
			value: perDone
		});
		$( "#slider" ).slider( "value", perDone );
	}
}

function fnResetAudioProgressBar() {	
	isPaused=false
	var perDone = 0;
	$( "#progressbar" ).progressbar({
		value: perDone
	});
	$( "#slider" ).slider( "value", perDone );
}

function fnHideShowAudioPlayer( isToHide ) {
	if( isToHide ) {
		$("#jp_container_1").css("visibility","hidden");
		$("#progressbar,#slider").css("visibility","hidden");
		$(".progressToolTip").css("visibility","hidden");
		$('#clsPlayPauseBtn').css("visibility","hidden");
	} else {
		$("#jp_container_1").css("visibility","visible");
		$("#progressbar,#slider").css("visibility","visible");
		$(".progressToolTip").css("visibility","visible");
		$('#clsPlayPauseBtn').css("visibility","visible");
	}
}

function fnChangeTitleText( str ) {
	$("#pgTitleFrame").html('<span id="spnPgTitleTxt">'+str+'</span>');
}

function fnAudioProgressTime(currTime, totalTime) {
	return ( msToTime(currTime) + ' / ' + msToTime(totalTime) );
}

function msToTime(s) {
	var ms = s % 1000;
	s = (s - ms) / 1000;
	var secs = s % 60;
	s = (s - secs) / 60;
	var mins = s % 60;
	var hrs = (s - mins) / 60;
	var secss = secs.toPrecision(2);
	var mss = ms.toPrecision(2);
	if( parseInt(secss) < 10 ) {
		secss = Math.floor(secss);
		secss = '0' + secss;
	}
	if( parseInt(mss) < 10 ) {
		mss = Math.floor(mss);
		mss = '0' + mss;
	} 
	if( secss > 0 ) {
		return secss + ':' + mss;
	} else {
		return '00:' + mss;
	}
	
}

function fnReplayPage() {
	
}

function fnIsCourseCompleted() {
	for(var i = 0; i < gModuleArr.length; i++) {
		var lArrLessons = gModuleArr[i].Lessons;
		for(var j = 0; j < lArrLessons.length; j++) {
			var lArrTopics = lArrLessons[j].Topics;
			for(var k = 0; k < lArrTopics.length; k++) {
				var lArrPages = lArrTopics[k].Pages;
				for(var l = 0; l < lArrPages.length; l++) {
					if( lArrPages[l].attr("MARKCOURSECOMPLETION") == "T" ) {
						return ( fCheckCompletion(gModuleArr[i].Lessons[j].Topics[k].Pages[l], "Page") );
					}
				}
			}
		}
	}
	return false;
}

function fnJumptoAcknowledgmentPage() {
	var ackPage = undefined;
	for(var i = 0; i < gModuleArr.length; i++) {
		var lArrLessons = gModuleArr[i].Lessons;
		for(var j = 0; j < lArrLessons.length; j++) {
			var lArrTopics = lArrLessons[j].Topics;
			for(var k = 0; k < lArrTopics.length; k++) {
				var lArrPages = lArrTopics[k].Pages;
				for(var l = 0; l < lArrPages.length; l++) {
					if( lArrPages[l].attr("MARKCOURSECOMPLETION") == "T" ) {
						ackPage = gModuleArr[i].Lessons[j].Topics[k].Pages[l].attr("ID");
					}
				}
			}
		}
	}
	if( ackPage != undefined ) {
		fnJumpToPageByID(ackPage);
	}
}

function fnAudioFinished() {	
	isAudioStreamPlaying = false;
	$("#jplayerPlay").removeClass("jp-play");
	$("#jplayerPlay").addClass("jp-play-deactive");	
	fnSetCurrSndObj(null);
	fnSetPageComp();
}

function fnGetUserName() {
	return ( BVScorm_GetUserName() );
}

function fnIsInActivity() {
	isInActivity = true;
}

function fnIsNotInActivity() {
	isInActivity = false;
}

function fnShowHidePlayerControls(val) {
	if( val ) {
		$('#clsBackBtn').css('display', 'block');
		$('#clsNxtBtn').css('display', 'block');
		$('#clsMnuBtn').css('display', 'block');
		$('#clsHelpBtn').css('display', 'block');
		//$('#clsReplay').css('display', 'block');
		
		$('#clsForwardBtn').css('display', 'block');
		$('#clsRevBtn').css('display', 'block');
		
		if( fnCheckPageComplection(gModuleArr[gCurrMod].Lessons[gCurrLess].Topics[gCurrTop].Pages[gCurrPage].attr("ID")) ){
			if($("#clsNxtBtn").hasClass("clsEnaNxtBtn")) {
				//$(".nextInst").show();
			}
		}
	} else {
		$('#clsBackBtn').css('display', 'none');
		$('#clsNxtBtn').css('display', 'none');
		$('#clsMnuBtn').css('display', 'none');
		$('#clsHelpBtn').css('display', 'none');
		$('#clsReplay').css('display', 'none');
		
		$('#clsForwardBtn').css('display', 'none');
		$('#clsRevBtn').css('display', 'none');
		/*if( fnCheckPageComplection(gModuleArr[gCurrMod].Lessons[gCurrLess].Topics[gCurrTop].Pages[gCurrPage].attr("ID")) ){
			$(".nextInst").hide();
		}*/
	}
}

/****************************************************************/
//tracking functions
function set(ID,value) {
	with (parent)
		{
		//set identifier if not already been set (now only set once)
		if (course.trackedObjects[course.currentSco.currentPage.trackingid] != 1||(course.trackedObjects[course.currentSco.currentPage.trackingid]==1&&course.currentSco.currentPage.parentItem.onePage!=null))
			{
			course.trackedObjects[ID] = value;
			//if the page is complete and progress hasnt already been incremented
			if (course.trackedObjects[course.currentSco.currentPage.trackingid] == 1 && course.currentSco.currentPage.updateProgress == true)
				{
				course.progressInd += 1; //increment the progress indicator
				course.currentSco.currentPage.updateProgress = false; //set the page so doesnt increment again
				// if object loaded (progress.js)
				if (course.currentSco.currentPage.objLoaded == true)
					{
						getProgressImage(); //call function in progress.js to update progress image
					}
				}
			}
		if (course.lockdown==MODE_LOCK && course.trackedObjects[course.currentSco.currentPage.trackingid]==1&&course.currentSco.currentPage.parentItem.onePage!=true)
			{
			unblock();
			}
		else if (course.lockdown==MODE_LOCK && course.trackedObjects[course.currentSco.currentPage.trackingid]==1&&course.currentSco.currentPage.parentItem.onePage==true&&course.trackedObjects[course.currentSco.currentPage.parentItem.trackingid]==1)
			{
			unblock();
			}
		}
	checkCompletion1();
	}
function checkCompletion1() {
	var totalKeys = 0, completedKeys = 0;
	for (var key in parent.course.trackedObjects) {
		if (typeof(parent.course.trackedObjects[key])=='number') {
			totalKeys++;
			if(parent.course.trackedObjects[key] == 1) {
				completedKeys++;
			}
		}
	}
	if(completedKeys == totalKeys) {
		parent.course.commit();
	}
}

function get(ID)
	{
	return parent.course.trackedObjects[ID]
	}

//status functions
function completion()
{
	var sum = 0;
	for (var i=0; i<completion.aruments.length; i++)
		{
		sum += get(completion.arguments[i]);
		}
	var retval = (sum / completion.aruments.length);
	if (retval!=0 && retval!=2) {retval = 1;}
	return retval
}
function chckPageVisited(pageId){
	for(var i=0; i<gPageTrackingArr.length;i++){
		if(gPageTrackingArr[i].id == pageId)
		{
			pageTracking = gPageTrackingArr[i]
			return true;
		}
	}
	return false;
}

function fCreateObjToArr(lObj) {
	if(lObj[0] == undefined && lObj != undefined) {
		lTempAObject = lObj;
		lObj = new Array();
		lObj[0] = lTempAObject;
	}
	return lObj;
}

////To resize page;
function resizeFrame() {
	
	if($(window).width()==1024 && $(window).height()==431)
	{
		is7Inch=true;
	}
	if($(window).width()==1280 && $(window).height()==631)
	{
		is10Inch=true;
	}
	if($(window).width()==980 && $(window).height()==674)
	{
		isIpad2=true;
	}
		
	var windowWidth = $(window).width();
	var windowHeight = $(window).height();
	var docWidth = $(document).width();
	var docHeight = $(document).height();
	  
	//alert("windowWidth = "+windowWidth+" windowHeight = "+windowHeight)
	//alert("docWidth = "+docWidth+" docHeight = "+docHeight)
	
	  var mainWidth = $('.player-container').width();
	  var mainHeight = $('.player-container').height();		  
	  var minWidth = 1280;
	  var minHeight = 720;
	  
	  function resizeWidth(newWidth) {
		//var newWidth = windowWidth;
		$('.player-container').css('width',newWidth);
		var newHeight = newWidth / minWidth * minHeight;
		$('.player-container').css('height',newHeight);
		mainWidth = $('.player-container').width();
		mainHeight = $('.player-container').height();

		////To set font according to width;
		var preferredWidth = 1280;
		var fontsize = 17;
		var displayWidth = newWidth;
		var percentage = displayWidth / preferredWidth;
		var newFontSize = Math.floor(fontsize * percentage)-1;				
		$("body").css("font-size", newFontSize);	
	  }
	  
	 function resizeHeight(newHeight) {				  
		//var newHeight = windowHeight;
		$('.player-container').css('height',newHeight);
		var newWidth = newHeight / minHeight * minWidth;
		$('.player-container').css('width',newWidth);
		mainWidth = $('.player-container').width();
		mainHeight = $('.player-container').height();		

		////To set font according to Height;
		var preferredHeight = 720;
		var fontsize = 17;
		var displayHeight = newHeight;
		var percentage = displayHeight / preferredHeight;				
		var newFontSize = Math.floor(fontsize * percentage)-1;				
		$("body").css("font-size", newFontSize);	
		
	  }			  
	   if (windowWidth >= docWidth) {
		  if(windowWidth <= minWidth){
			resizeWidth(windowWidth);
			$(".player-container").css("left", "0px");			
		  }else{
			resizeWidth(minWidth);
		  }
	  }
	  
	   if (windowHeight < mainHeight) {
	   
		  if(windowHeight <= minHeight){
			resizeHeight(windowHeight);	
		  }else{
			 resizeHeight(minHeight);
		  }
	  }
	  
	  //To align content into center of the page.
	    var space = windowWidth - mainWidth;
		var spacev = windowHeight - mainHeight;
	if((space>0))
	{
		$(".player-container").css("left", (space/2) );
	}
	 $(".player-container").css("top", (spacev/2) );
	 /*
	 if(isiPAD)
	 {
		if(ver[0]!=8)
		{
			$("#footerbuttons").css("top", "-30%" );
			//$(".player-container").css("top", "0%");
		}
        if(ver[0]==9 || ver[0]==7)
		{
			$("#footerbuttons").css("top", "0%" );
		}
		
	 }*/
	var topBarHeight = 16;
	var bottomBarHeight = (parseFloat($("#btmFrame").css("height")));
	var playerContHeight = parseFloat($(".player-container").css("height"));
		 
	

	/*for managing the height for menu sheen and menu, avoiding overlapping on footer and header*/
	var tempActualContentHeight = ((playerContHeight-(topBarHeight+bottomBarHeight))-88);
	$(".CLSSPG_CONTAINER").css({"height":(tempActualContentHeight)+"px"});
	/*for transcript box*/
	//id_transcriptBox
	//alert(windowHeight);
	var tempheightforTTbox = parseFloat(tempActualContentHeight-5);
	/* if(windowHeight < 500){
		tempheightforTTbox = parseFloat(tempActualContentHeight+1);
	}
	if(windowHeight < 750 && windowHeight >500 && isTouchDevice){

		tempheightforTTbox = parseFloat(tempActualContentHeight+5);
	}
	if(windowHeight < 650 && windowHeight > 500 && isTouchDevice){
	

		tempheightforTTbox = parseFloat(tempActualContentHeight);
	} */
	//$("#id_transcriptBox").css({"top":tempheightforTTbox+"px"});
	$("#id_transcriptBox").css({"top":"77.317%"});
	$("#id_transcriptBox").css({"left":"1.4%"});
	
	/* if(isiPAD)
	{
		
	} */

		
}
////End Resize;

function isSTab(){	
	return navigator.platform.toLowerCase().indexOf("linux")==0;	
}

function onAudioStart(){

	//disabled slider here for show progressbar 
	//fnDisableGlobalSlider();
	/*if( _currAudioPlayingPath != null ) {
		fnHidePreloader();
		fnEnablePlay();
	}*/
	if(!isAndroid)
	{
		if( _currAudioPlayingPath != null ) {
			fnEnablePlay();
			/*Added to solve Audio Cutting issue*/
			if(audioObjRef!="" && !audioObjRef.paused){
				
				if(audioObjRef.currentTime<0.5)
				{
					matchAudioTimeWithTimeline();
					/*done to pause the mastertimeline and to match with audio */
					if(!isAndroid)
					{	
						$(".clsPreloaderAudio").css("display","none");
						$(".clsPreloader").css("display","none");
						masterTimeline.play();
					}
				}
			}		
		}
	}
}
/*This function is added to solve audio duration issue on Android tab*/
function onAudioCanPlay()
{
	if( _currAudioPlayingPath != null ) {
		fnEnablePlay();
		//Added to solve Audio Cutting issue
		if(audioObjRef!="" && !audioObjRef.paused)
		{			
			if(audioObjRef.currentTime<0.5)
			{	
				matchAudioTimeWithTimeline();
				if(isAndroid)
				{	
					setTimeout(function(){
						
						$(".clsPreloaderAudio").css("display","none");
						$(".clsPreloader").css("display","none");
						masterTimeline.play();
					},1000);
				}
				else
				{
					$(".clsPreloaderAudio").css("display","none");
					$(".clsPreloader").css("display","none");
					masterTimeline.play();
				}
			}
		}
	}
}
function onAudioTimeUpdate()
{
	//disabled slider here for show progressbar
	//fnDisableGlobalSlider();
	/*Added to solve Audio Cutting issue*/
	if(audioObjRef!="" && !audioObjRef.paused){
		if(audioObjRef.currentTime<0.5)
			masterTimeline.play();
	}
}
function onFlashAudioTimeUpdate()
{	
	bPageStateChange = false;
	bAudioPlaying = true;
	$('#clsPlayPauseBtn').removeClass("clsPlay");
	$('#clsPlayPauseBtn').addClass("clsPause");
}
function sliderEnable() 
{
		/*$( "#slider" ).slider({ disabled: false }).draggable("enable");
		$(".ui-slider-handle").css("cursor","pointer");
		$( ".ui-slider-range,.ui-slider-handle" ).css("opacity","1")
		$(".ui-slider-handle").css({'background-color': '#F6F6F6','border': '1px solid #CCC'});
		$( "#progressbar" ).progressbar({value: 0});
		$( "#slider" ).slider( "value", 0 );*/
		setPlayPauseButtonState("FALSE");
		setTranscriptButtonState("FALSE");
		setAudioButtonState("FALSE");
}

function sliderDisable()
{
		$( "#slider" ).slider( "value", 100 );
		//$("#slider" ).slider({ disabled: true });
		//$( "#slider" ).slider({ disabled: true }).draggable("disable");
	/*	$("#slider").css({'opacity': '1','filter':'Alpha(Opacity=100)'});
		$(".ui-slider-handle").css({'background-color': '#888888','border': '1px solid #888888'});
		$(".ui-slider-handle").css("cursor","default");
		$(".ui-slider-range" ).css("opacity","0.5")
		$( "#progressbar" ).progressbar({value: 100});*/
		
		
}

function onAudioEnd()
{	
	//sliderDisable()
	bAudioCompleted = true;
	bAudioPlaying = false;
	isPaused = true;
	if( !isIntroPage ) {
		fnDisablePlay();
		try {
			fnCheckAndMarkItemCompleted();
		} catch(e) {
		
		}
		fnSetPageComp();
	}
	fnSetCurrSndObj(null);
}


function StopCurrSndObj() {  
	sliderDisable();
	fnSetCurrSndObj(null);
	setPlayPauseButtonState("TRUE");
}

var audioObjRef = ""; //To hold reference to the audio tag in player html
var fallbackFlashRef = ""; //To hold reference of fallback flash object

function replayAudio()
{
	if(!bFlashFallbackActive)
	{
		//audioObjRef.currentTime = 0.1;
		initAudioPlayer(_currAudioPlayingPath);
		//audioObjRef.play(); - Playing in playPauseAudio method
	}
	else
	{
		fallbackFlashRef.replayAudio();
	}
}

var bCallBackAdded = false;
function initAudioPlayer(audioPathParam)
{

	//fnShowPreLoader();
	if(audioObjRef == "") {
		audioObjRef = document.getElementById("audioplayer");
		audioObjRef.loop = false;
		/*audioObjRef.addEventListener("loadedmetadata", function()
		  {
			alert('duration:'+audioObjRef.time);
		  }
		)
		audioObjRef.addEventListener("loadeddata", function()
		  {
			alert('duration:'+audioObjRef.duration);
			//if( !isIntroPage ) audioObjRef.pause();
		  }
		);*/
		/*audioObjRef.addEventListener("canplay", function()
		  {
			//alert('canplay::isIntroPage:-' + isIntroPage);
			/*if( !isIntroPage ) { 
				try {
					alert('audioObjRef = ' + audioObjRef);
					alert('audioObjRef.autoplay = ' + audioObjRef.autoplay);
					audioObjRef.pause();
				} catch (e) {
					alert('ERERIOEMRENRN');
				}
			}
		  }
		);*/
		/*audioObjRef.addEventListener("loadstart", function()
		  {
			//alert('loadstart');
		  }
		);
		audioObjRef.addEventListener("error", function(e)
		  {
			//alert( $('#audioplayer').attr('src') );
			//alert( "Error loading audio file:-" + e );
		  }
		);
		audioObjRef.addEventListener("ended", function(e)
		  {
			//alert( 'ended' );
			//onAudioEnd();
		  }
		);*/
	}
	/*}*/
	if(fallbackFlashRef == "")
	{
		//fallbackFlashRef = document.getElementById("flashAudio");
	}
	initAudioSource(audioPathParam);
}

function initAudioSource(audioPathParam)
{
 	if (audioObjRef.canPlayType)
 	{
 		bFlashFallbackActive = false;
		var isFirefox = typeof InstallTrigger !== 'undefined';   // Firefox 1.0+
		/* if ( "" != audioObjRef.canPlayType('audio/ogg; codecs="vorbis"') && isFirefox) {
		 	audioObjRef.setAttribute('src', audioPathParam+'.ogg');
		 	audioObjRef.setAttribute('type', 'audio/ogg');
	
		} else if ( "" != audioObjRef.canPlayType('audio/mpeg')) {
		 	audioObjRef.setAttribute('src', audioPathParam+'.mp3');
		 	audioObjRef.setAttribute('type', 'audio/mpeg');
		} */
		 	audioObjRef.setAttribute('src', audioPathParam+'.mp3');
		 	audioObjRef.setAttribute('type', 'audio/mpeg');
		
		/*To generate timeline object*/
		generateTimeLine();
		currentAudioObj=1;
		audioObjRef.load();
		//audioObjRef.play();		
		//masterTimeline.play();
		//setTimeout(function(){matchAudioTimeWithTimeline()},1000);
		bAudioPlaying = true;
		isPaused=false
		sliderEnable();

	} else {
		//Browser doesn't support audio tag, using fallback to load and play sound
		bFlashFallbackActive = true;
		//Using flash fallback to play audio (for non html5 compatible browsers)
		fallbackFlashRef.loadMp3(audioPathParam+'.mp3');
	}
}

function playPauseAudio()
{
	if(videoObjectId)
	{
		if(videoObjectId.currentTime >= videoObjectId.duration){
			return;
		}
		if(videoPlaying)
		{
			if(videoPausedBefore){
				videoObjectId.play();

				$('#clsPlayPauseBtn').removeClass("clsPlay");
				$('#clsPlayPauseBtn').addClass("clsPause");
				$('#clsPlayPauseBtn span').html("PAUSE");
				videoPlaying=true;
				videoPausedBefore = false;
			}else{
				videoObjectId.pause();

				$('#clsPlayPauseBtn').removeClass("clsPause");
				$('#clsPlayPauseBtn').addClass("clsPlay");
				$('#clsPlayPauseBtn span').html("PLAY");
				videoPlaying=false;
			}
		}
		else
		{
			videoObjectId.play();

			$('#clsPlayPauseBtn').removeClass("clsPlay");
			$('#clsPlayPauseBtn').addClass("clsPause");	
			$('#clsPlayPauseBtn span').html("PAUSE");
			videoPlaying=true;
		}
		return;
	}

	if(bAudioPlaying && bAudioDisable.toUpperCase() != "TRUE")
	{
		
		if(gModuleArr[gCurrMod].Lessons[gCurrLess].Topics[gCurrTop].Pages[gCurrPage].attr("ISVIDEO") == "Y"){
			if(document.getElementById("myVideo")){
				document.getElementById("myVideo").pause();
			}
		}
			
		if(!bFlashFallbackActive)
		{
			if(typeof(audioObjRef) != "string"){	
				masterTimeline.pause();
				audioObjRef.pause();
			}
		} else {
			fallbackFlashRef.pauseAudio();
		}
		//added for menu issue
		if($('#clsPlayPauseBtn').hasClass("clsPlayDisable")){
		
		}else{
			$('#clsPlayPauseBtn').removeClass("clsPause");
			$('#clsPlayPauseBtn').addClass("clsPlay");
		}
	} else {

		if(gModuleArr[gCurrMod].Lessons[gCurrLess].Topics[gCurrTop].Pages[gCurrPage].attr("ISVIDEO") == "Y"){
			if(document.getElementById("myVideo")){
				document.getElementById("myVideo").play();
			}
		}
		if(!bFlashFallbackActive)
		{
				if(typeof(audioObjRef) != "string"){
					/*Added to solve Audio repeat issue on Mac safari*/
					if((parseInt(masterTimeline.duration())!=0))
					{
						if(isSliderDisable)
						{
							masterTimeline.play();
							audioObjRef.play();
						}
						else
						{
							if(currentAudioObj!=0)
							{
								masterTimeline.play();
								audioObjRef.play();
							}
						}
					}	
				}
		} else {
			fallbackFlashRef.playAudio();
		}
		
		//added for menu issue
		if($('#clsPlayPauseBtn').hasClass("clsPlayDisable")){
		
		}else{
			$('#clsPlayPauseBtn').removeClass("clsPlay");
			$('#clsPlayPauseBtn').addClass("clsPause");
		}
	}
	bAudioPlaying = !(bAudioPlaying);
}

function setPlayPauseButtonState(audioStateParam) {
	if(audioStateParam.toUpperCase() == "TRUE") {
		
		//$("#clsAudioBtn").attr("disabled", "disabled").css("cursor", "default");
		//$("#clsReplayBtn").attr("disabled", "disabled").css("cursor", "default");
		//$("#clsPlayPauseBtn").attr("disabled", "disabled").css("cursor", "default");

		//$("#clsAudioBtn").fadeTo('slow', 0.5);
		//$('#clsReplayBtn').fadeTo('slow', 0.5);
		//$("#clsPlayPauseBtn").fadeTo('slow', 0.5);

		//$('#clsAudioBtn').removeClass("clsAudioUnmute");
		//$('#clsAudioBtn').removeClass("clsAudioMute");
		//$('#clsReplayBtn').removeClass("clsReplay");
		
		$("#clsPlayPauseBtn").removeClass("clsPlay");
		$("#clsPlayPauseBtn").removeClass("clsPause");
		$('#clsPlayPauseBtn').addClass("clsPlayDisable");
		sliderDisable()
		//$('#clsAudioBtn').addClass("clsUnmuteDisable");
		//$('#clsReplayBtn').addClass("clsReplayDisable");
	} else {
	
		//$("#clsAudioBtn").removeAttr('disabled').css("cursor", "pointer");
		//$("#clsReplayBtn").removeAttr('disabled').css("cursor", "pointer");
		//$("#clsPlayPauseBtn").removeAttr('disabled').css("cursor", "pointer");

		//$("#clsAudioBtn").fadeTo('slow', 1);
		//$('#clsReplayBtn').fadeTo('slow', 1);
		//$('#clsPlayPauseBtn').fadeTo('slow', 1);

		//$('#clsAudioBtn').removeClass("clsUnmuteDisable");
		//$('#clsAudioBtn').addClass("clsAudioUnmute");
		$('#clsPlayPauseBtn').removeClass("clsPlayDisable");
		$('#clsPlayPauseBtn').addClass("clsPlay");
		$('#clsPlayPauseBtn span').html("PLAY");

		//$('#clsReplayBtn').removeClass("clsReplayDisable");
		//$('#clsReplayBtn').addClass("clsReplay");
	}
}

function EnableFooterButtons(buttonState){
	if(buttonState){
		$("#clsNxtBtn").removeClass("clsDisNxtBtn");
		$("#clsBackBtn").removeClass("clsDisBackBtn");
		$("#clsPlayPauseBtn").removeClass("clsPlayDisable");
		/*$("#clsReplay").css("opacity","1");
		$("#clsReplay").css("cursor","pointer");*/
		$("#clsReplay").removeClass("clsReplayDis");
		//$("#clsAudioOnBtn").css("opacity","1")
		//$("#clsAudioOffBtn").css("opacity","1");
		$("#clsAudioOnBtn,#clsAudioOffBtn").removeClass("clsAudioDis");
		$("#transcriptBtn").removeClass("clsTransBtnDisable");
	}else{
		$("#clsNxtBtn").addClass("clsDisNxtBtn");
		$("#clsBackBtn").addClass("clsDisBackBtn");
		$("#clsPlayPauseBtn").addClass("clsPlayDisable");
		/*$("#clsReplay").css("opacity","0.5");
		$("#clsReplay").css("cursor","default");*/
		$("#clsReplay").addClass("clsReplayDis");
		/*$("#clsAudioOnBtn").css("opacity","0.5")
		$("#clsAudioOffBtn").css("opacity","0.5");*/
		$("#clsAudioOnBtn,#clsAudioOffBtn").addClass("clsAudioDis");
		$("#transcriptBtn").addClass("clsTransBtnDisable");
	}
}
function setMenuButtonState(transState){
	if(transState.toUpperCase() == "TRUE") {
		$("#clsMnuBtn").css("opacity","0.5");
		$("#clsMnuBtn").css("cursor","default");
	}else{
		$("#clsMnuBtn").css("opacity","1");
		$("#clsMnuBtn").css("cursor","pointer");
	}
}
function setAudioButtonState(audioState){
	return //remove audio button
	if(audioState.toUpperCase() == "TRUE") {
		$("#clsAudioOffBtn").css("display","none");
		$("#clsAudioOnBtn").css("display","inline");
		//$("#clsAudioOnBtn").css("opacity","0.5");
		$("#clsAudioOnBtn,#clsAudioOffBtn").addClass("clsAudioDis");
		$("#clsAudioOnBtn").css("cursor","default");	
	}else{
		//$("#clsAudioOnBtn").css("opacity","1");
		$("#clsAudioOnBtn").css("cursor","pointer");
		$("#clsAudioOnBtn,#clsAudioOffBtn").removeClass("clsAudioDis");
		if(isAudioEnable){
			$("#clsAudioOffBtn").css("display","none");
			$("#clsAudioOnBtn").css("display","inline");
		}else{
			$("#clsAudioOnBtn").css("display","none");
			$("#clsAudioOffBtn").css("display","inline");
		}
	}
}
function setNxtBckButtonState(transState){
	if(transState.toUpperCase() == "TRUE") {
		$("#clsNxtBtn").addClass("clsDisNxtBtn");
		$("#clsBackBtn").addClass("clsDisBackBtn");	
	}else{
		$("#clsNxtBtn").removeClass("clsDisNxtBtn");
		$("#clsBackBtn").removeClass("clsDisBackBtn");	
	}
}
function setReplayButtonState(transState){
	if(transState.toUpperCase() == "TRUE") {
		/*$("#clsReplay").css("opacity","0.5");
		$("#clsReplay").css("cursor","default");*/
		$("#clsReplay").addClass("clsReplayDis");
	}else{
		/*$("#clsReplay").css("opacity","1");
		$("#clsReplay").css("cursor","pointer");*/
		$("#clsReplay").removeClass("clsReplayDis");
	}
}
function setTranscriptButtonState(transState){
	if(transState.toUpperCase() == "TRUE") {
		fnhideTranscript();
		$("#transcriptBtn").removeClass().addClass("clsTransBtnDisable");
	}else{
		$("#transcriptBtn").removeClass("clsTransBtnDisable");
		if(isTransEnable){
			$("#transcriptBtn").removeClass("clsTransOnBtn");
			$("#transcriptBtn").addClass("clsTransOffBtn");	
			$("#transcriptBtn span").html("TRANSCRIPT OFF");
			fnshowTranscript();
		}else{
			$("#transcriptBtn").removeClass("clsTransOffBtn");
			$("#transcriptBtn").addClass("clsTransOnBtn");
			$("#transcriptBtn span").html("TRANSCRIPT ON");
			fnhideTranscript();
		}
	}
}
function fnEnablePlay() {
	//added for menu issue
	if($('#clsPlayPauseBtn').hasClass("clsPlayDisable")){
		return;
	}

	$('#clsPlayPauseBtn').removeClass("clsPlayDisable");
	$('#clsPlayPauseBtn').removeClass("clsPlay");
	$('#clsPlayPauseBtn').addClass("clsPause");
	$("#clsPlayPauseBtn").css("cursor", "pointer");
}

function fnDisablePlay() {
	$("#clsPlayPauseBtn").removeClass("clsPlay");
	$("#clsPlayPauseBtn").removeClass("clsPause");
	$('#clsPlayPauseBtn').addClass("clsPlayDisable");
	$("#clsPlayPauseBtn").css("cursor", "default");
	currentAudioObj=0;
	sliderDisable();
	
}

function fnRemoveAudio() {
	//$("#audioplayer").remove();
}

function fnHideShellBtn(instanceObj, lcase) {
	(lcase) ? (instanceObj.css("visibility","hidden")) : (instanceObj.css("visibility","visible"));
}
function fnDisableShellBtn(instanceObj, lcase) {
	if( (lcase) && (instanceObj.hasClass("activcls")) ) {
		instanceObj.toggleClass("activcls");
	} else if( (!lcase) && (!instanceObj.hasClass("activcls")) ) {
		instanceObj.toggleClass("activcls");
	}
}

function fnDisablePlayerButton(val) {
	if(val){
		$("#clsMnuBtn").css("opacity","0.5");
		$("#clsMnuBtn").css("cursor","default");
		$("#clsHelpBtn").css("opacity","0.5");
		$("#clsHelpBtn").css("cursor","default");
		$("#clsGlosBtn").css("opacity","0.5");
		$("#clsGlosBtn").css("cursor","default");
		setPlayPauseButtonState("TRUE");
		setTranscriptButtonState("TRUE");
		setAudioButtonState("TRUE");
		setReplayButtonState("TRUE");		
		/*$("#clsRevBtn").css("opacity","0.5");
		$("#clsRevBtn").css("cursor","default");
		$("#clsForwardBtn").css("opacity","0.5");
		$("#clsForwardBtn").css("cursor","default");*/
	}else{
		$("#clsMnuBtn").css("opacity","1");
		$("#clsMnuBtn").css("cursor","pointer");
		$("#clsHelpBtn").css("opacity","1");
		$("#clsHelpBtn").css("cursor","pointer");
		$("#clsGlosBtn").css("opacity","1");
		$("#clsGlosBtn").css("cursor","pointer");
		
		setPlayPauseButtonState("FALSE");
		setTranscriptButtonState("FALSE");
		setAudioButtonState("FALSE");
		setReplayButtonState("FALSE");		
		//$("#clsRevBtn").css("opacity","1");
		//$("#clsRevBtn").css("cursor","pointer");
		//$("#clsForwardBtn").css("opacity","1");
       // $("#clsForwardBtn").css("cursor","pointer");
		}
	}
/**for saving the assessment score**/
function fnSetAssesmentData(){	

		var assessmentObj = new Object();
		assessmentObj.aCurrentQuestion = aCurrentQuestion;
		assessmentObj.questiontext = questiontext;
		assessmentObj.userSelectionArray = userSelectionArray;
		assessmentObj.correctAnsArray = correctAnsArray;
		assessmentObj.isCorrect = isCorrect;
		assessmentArray[aCurrentQuestion]= assessmentObj;
}			
function fSendCouseToServerPage() 
{
	var CourseID = "01Pai201601";
	var UniqueID = fTimeStamp();
	
	$.ajax({
		type: "POST",
		url: "http://elseviernetcme.istream4.prev.datacon.nl/ElsevierNET-cme/certificate/CompleteCourse.aspx?CourseID="+CourseID+"&UniqueID="+UniqueID,
		data: $("#myform").serialize(),
		success: function(data){
		}                                                                              
	});   
}
function fTimeStamp(){
	var currDate = new Date();
	var D = currDate.getDate();
	var M = currDate.getMonth()+ 1;
	var Y = currDate.getFullYear();
	var T = currDate.getTime();
	//var theDate:String = (M + "/" + D + "/" + Y);
	var theTimeStamp = (M + "" + D + "" + Y+""+T);
	return theTimeStamp.toString()
}

/***************************************************
Flash Audio player methods:
--------------------------
	1) loadMp3(mp3Path)
	2) onSndLoadComplete
	3) playAudio
	4) pauseAudio
	5) replayAudio
	6) stopAudio
****************************************************/

  function iOSversion() {
  if (/iP(hone|od|ad)/.test(navigator.platform)) {
    // supports iOS 2.0 and later: <http://bit.ly/TJjs1V>
    var v = (navigator.appVersion).match(/OS (\d+)_(\d+)_?(\d+)?/);
    return [parseInt(v[1], 10), parseInt(v[2], 10), parseInt(v[3] || 0, 10)];
  }
}	


function setVideoObjectSimulation(videoId){
	if(videoId == ""){
		return;
	}
	videoObjectId = videoId;
	videoPausedBefore = false;
	//video mute button control
	var tempStr = $("#clsAudioOffBtn").css("display")
	var videoObj = document.getElementById(""+videoId);
	videoObjectId = document.getElementById(""+videoId);
	/* if( tempStr != "none"){
		videoObj.muted = true;
	}
	videoObj.addEventListener('volumechange', function(e) 
	{
		if(audioControlFromPlayer){
			audioControlFromPlayer = false;
			return;
		}
		if(videoObj.muted){
			$("#clsAudioOnBtn").css("display","none");
			$("#clsAudioOffBtn").css("display","inline");
			isAudioEnable = false;
			bAudioMute = true
		}else{
			$("#clsAudioOffBtn").css("display","none");
			$("#clsAudioOnBtn").css("display","inline");
			isAudioEnable = true;
			bAudioMute = false
		}
	}) */
	
	//$('#'+videoObjectId).
// below code resolves mac safari full screen exit player alignment issue by sachin
	$('#'+videoId).bind('webkitfullscreenchange mozfullscreenchange fullscreenchange', function(e) {
    var state = document.fullScreen || document.mozFullScreen || document.webkitIsFullScreen;
    var event = state ? 'FullscreenOn' : 'FullscreenOff';    
	if(event=="FullscreenOff")
	resizeFrame();
});
}
function fnTest_Cation(){
	
	anionTest = "no";
	if(cationTest=="yes"){

		$(".test_cation").show();
		$(".test_cation").css("display","block");
		$(".test_cation").removeClass("pgCationDisable").addClass("pgCationEnable");
		$(".test_cation").unbind("click");
		$(".test_cation").bind("click",function(){
			$(".test_cation").css("display","none");
			fnSetCurrSndObj(null);	
			//fnJumpToPageByID("cat_Al");	
			fnLoadCationPage();
		});
		$(".testCompleted").fadeIn(500);
	}else{
		// both done
		fnCompleteCompound();
		$(".goToHome").fadeIn(500);		
		$("#clsHomeBtnPg").css("display","block").fadeIn(500);	
	}
}

function fnTest_Anion(){
	cationTest = "no";

	if(anionTest=="yes"){
		$(".test_anion").css("display","block");
		$(".test_anion").removeClass("pgAnionDisable").addClass("pgAnionEnable");	
		$(".test_anion").unbind("click");
		$(".test_anion").bind("click",function(){
			$(".test_anion").css("display","none");
			fnSetCurrSndObj(null);	
			//fnJumpToPageByID("M0L1T1P4");	
			fnLoadAnionPage();
		});
		$(".testCompleted").fadeIn(500);
	}else{
		// both done
		fnCompleteCompound();
		$(".goToHome").fadeIn(500);
		$("#clsHomeBtnPg").css("display","block").fadeIn(500);	
	}
}

function fnNext_UknownSol(){
	return;
	$(".test_Next_Solution").css("display","block");
	$(".test_Next_Solution").removeClass("pgUnknow_sol_Disable").addClass("pgUnknow_sol_Enable");	
	$(".test_Next_Solution").unbind("click");
	$(".test_Next_Solution").bind("click",function(){
		$(".test_Next_Solution").css("display","none");
		fnSetCurrSndObj(null);	
		fnJumpToPageByID("M0L1T1P1");
	});
}
function fnLoadCationPage(){
	var tempCation = selectedCompoundObj.find("Cation").text();
	var tempAnion = selectedCompoundObj.find("Anion").text();
	compCationId = selectedCompoundObj.find("Cation").attr("IndexNo");
	compAnionId = selectedCompoundObj.find("Anion").attr("IndexNo");
	var pageId = ""
	switch(compCationId){
		case "1":
				pageId="cation_Al"; //Al3+
			break;
		case "2":
			pageId="cation_Ammonium_Bro";  //NH4+
			break;
		case "3":
			pageId="cation_Calcium"; //CA2+
			break;
		case "4":
			pageId="cation_Copper"; //Cu2+
			break;
		case "5":
			if(userLevel == "AC"){
				pageId="cation_Fe2_Alevel"; //Fe2+ A level
			}else{
				pageId="cation_Fe2"; //Fe2+
			}
			break;
		case "6":
			pageId="cation_Fe3"; //Fe3+
			break;
		case "7":
			pageId="cation_Zn2"; //Zn2+
			break;
		case "8":
			pageId="cation_Barium"; //Ba2+
			break;
		case "9":
			pageId="cation_Chromium"; //Cr3+
			break;
		case "10":
			pageId="cation_Mg2"; //Mg2+
			break;
		case "11":
			pageId="cation_Mn2"; //Mn2+
			break;
		case "12":
			pageId="cation_K";
			break;
		case "13":
			pageId="cation_Na";
			break;
		default:
			break;
	}
	
	fnJumpToPageByID(pageId)
}
function fnLoadAnionPage(){
	var tempCation = selectedCompoundObj.find("Cation").text();
	var tempAnion = selectedCompoundObj.find("Anion").text();
	compCationId = selectedCompoundObj.find("Cation").attr("IndexNo");
	compAnionId = selectedCompoundObj.find("Anion").attr("IndexNo");
	var pageId="";
	
	if(IdentityShown == "no"){
		//unknown compound
		switch(compAnionId){
		case "1":
			if(compCationId == 2 || compCationId == 8 || compCationId == 3 ){
				pageId="anion_Bromide_UK1"; //Br- (Am_Ba_Ca)
			}else{
				pageId="anion_Bromide_UK2";
			}
			break;
		case "2":
				if(userLevel == "AC"){
					pageId="anion_Amm_Carbonate_UK"; //CO32-
				}else{
					pageId="anion_Amm_Carbonate_UK"; //CO32-
				}
			break;
		case "3":
			if(userLevel == "AC"){
				if(compCationId == 2 || compCationId == 8 || compCationId == 3 ){
					pageId="anion_Am_Ba_ca_Chloride"; //Cl- 				
				}
				else
				{
					pageId="anion_Chloride_UK3"; //Cl-
				}
			}else{
				pageId="anion_Chloride_UK3"; //Cl-				
			}
			break;
		case "4":
			if(userLevel == "AC"){
				if(compCationId == 2 || compCationId == 8 || compCationId == 3 ){
					pageId="anion_Iodide_A_level_UK"; //I  
				}
				else
				{
					pageId="anion_Iodide_UK4"; //I
				}
			}else{
				pageId="anion_Iodide_UK4"; //I
			}
			break;
		case "5":
			if(userLevel == "AC"){
				pageId="anion_Potassium_Nitrate_UK"; //NO3-
			}else{
				pageId="anion_Potassium_Nitrate_UK"; //NO3-
			}
			break;
		case "6":
			pageId="anion_Ba_Na_Nitrite_NO2"; //NO2-
			
			break;
		case "7":
			if(userLevel == "AC"){
				pageId="anion_Sulfate_UK"; // SO42-
			}else{
				pageId="anion_Sulfate_UK"; // SO42-
			}			
			break;
		case "8":
			pageId="anion_Sulfite_SO3_UK"; // SO32-
			break;
		default:
			break;
		}
	}
	else{
		//Known compound
		switch(compAnionId){
		case "1":
			if(compCationId == 2 || compCationId == 8 || compCationId == 3 ){
				pageId="anion_Br"; //Br- 
			}else{
				pageId="anion_Bromide_Known";
			}
			break;
		case "2":
				pageId="anion_Ammonium_Carbonate"; //CO32-
			break;
		case "3":
			if(userLevel == "AC"){
				if(compCationId == 2 || compCationId == 8 || compCationId == 3 ){
					pageId="anion_Chloride"; //Cl-
				}
				else
				{	
					pageId="anion_Chloride_O_level"; //Cl-
				}
			}else{
				pageId="anion_Chloride_O_level"; //Cl-
			}
			break;
		case "4":
			if(userLevel == "AC"){
				if(compCationId == 2 || compCationId == 8 || compCationId == 3 ){
					pageId="anion_Iodide"; //I-
				}else{
					pageId="anion_Iodide_O_level";
				}
			}else{
				pageId="anion_Iodide_O_level";
			}
			break;
		case "5":
			if(userLevel == "AC"){
					pageId="anion_Nitrate"; //NO3-
			}else{
					pageId="anion_Nitrate"; //NO3-
			}
			break;
		case "6":
			pageId="anion_Barium_Nitrate_NO2"; //NO2-			
			break;
		case "7":
			if(userLevel == "AC"){
				pageId="anion_Sulfate"; // SO42-
			}else{
				pageId="anion_Sulfate"; // SO42-
			}
			break;
		case "8": 
			pageId="anion_Sulfite_SO3";
			break;
		default:
			break;
		}
	}
	fnJumpToPageByID(pageId);
}
function fnCompleteCompound(){
	selectedLabObj.attr("visited","true")
}
function fnCationSolutionDynamicList(){
	if(userLevel=="AC"){
		//for A level removed dropDown values are potassium (K+ ) /sodium (Na+) & barium (Ba2+)		
		$($(".clsSelectOptions .clsOptions")[13]).remove();
		$($(".clsSelectOptions .clsOptions")[3]).remove();
	}else if(userLevel=="OS"){
		$($(".clsSelectOptions .clsOptions")[12]).remove();
		if(!fExistInArr(totalCationIdArr, 11)){
			$($(".clsSelectOptions .clsOptions")[10]).remove();
		}
		if(!fExistInArr(totalCationIdArr, 10)){
			$($(".clsSelectOptions .clsOptions")[9]).remove();
		}
		if(!fExistInArr(totalCationIdArr, 9)){
			$($(".clsSelectOptions .clsOptions")[5]).remove();
		}
		if(!fExistInArr(totalCationIdArr, 1)){
			$($(".clsSelectOptions .clsOptions")[1]).remove();
		}
	}else{
		//OP Dropdown values 
		$($(".clsSelectOptions .clsOptions")[12]).remove();
		
		if(!fExistInArr(totalCationIdArr, 11)){
			$($(".clsSelectOptions .clsOptions")[10]).remove();
		}
		if(!fExistInArr(totalCationIdArr, 10)){
			$($(".clsSelectOptions .clsOptions")[9]).remove();
		}
		if(!fExistInArr(totalCationIdArr, 9)){
			$($(".clsSelectOptions .clsOptions")[5]).remove();
		}
	}
}
function fnAnionSolutionDynamicList(){
	if(userLevel=="AC"){
	}else {
		//OS and OP
		if(!fExistInArr(totalAnionIdArr, 8)){
			$($(".clsSelectOptions .clsOptions")[7]).remove();
		}
		if(!fExistInArr(totalAnionIdArr, 6)){
			$($(".clsSelectOptions .clsOptions")[5]).remove();
		}
		if(!fExistInArr(totalAnionIdArr, 1)){
			$($(".clsSelectOptions .clsOptions")[1]).remove();
		}
	}
}

function fnObservationTable(){
	$(".finalTableBtn").addClass("finalTableBtnEnable").show().bind("click", showFinalTable);
	function showFinalTable(){
		$(".finalTableBtn").removeClass("finalTableBtnEnable");
		$(".clsCationTable, .clsAnaionTable").fadeOut(400);
		setTimeout (function(){
			$(".finTable").fadeIn(400);
			$("#finalTableClose").show(300);
		},400);		
	}
	$("#finalTableClose").bind("click", fnTableClose);
	function fnTableClose(){	
		$(".finalTableBtn").addClass("finalTableBtnEnable");
		$(this).fadeOut(400);
		$(".finTable").fadeOut(400);
		setTimeout (function(){						
			$(".clsCationTable, .clsAnaionTable").fadeIn(300);
		},400);
	}
}