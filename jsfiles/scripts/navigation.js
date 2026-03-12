// JavaScript Document
/*********** Player level constants and attributes are initialized here ********************/

function fnCurrentPageObj(lPageId){
	var moduleCounter, lessonCounter, topicCounter, pageCounter, totalPageCounter;
	moduleCounter = 0;
	totalPageCounter = 0;
	var isPageAvailable = false;
	oXML.find("MODULE").each(function() {
		lessonCounter = 0;
		$(this).find("LESSON").each(function() {
			topicCounter = 0;
			$(this).find("TOPIC").each(function() {
				pageCounter = 0;
				$(this).find("PAGE").each(function() {
					if($(this).attr("ID") == lPageId){
						gCurrPage = pageCounter;
						gCurrTop = topicCounter;
						gCurrLess = lessonCounter;
						gCurrMod = moduleCounter;
						//To skip assessment pages
						if( $(this).attr("SHOWINMENU").toUpperCase() == "F") {
						gCurrPageNum--; //to solve page counter issue for assessment and result page
						}else
						gCurrPageNum = (totalPageCounter + 1);
						isPageAvailable = true;
					}
					pageCounter++;
					//---------------------------------------------
					//SS Update

					if( $(this).attr("SHOWINMENU").toUpperCase() == "F") {
						
					}
					else
					totalPageCounter++;

					//alert('XML file loaded successfully >>> ' + $(this).find("PAGETITLE").text());
				});
				topicCounter++;
				//alert("Total number of pages in topic are >>> " + pageCounter);
			});
			lessonCounter++;
			//alert("Total number of topics in lesson are >>> " + topicCounter);
		});
		moduleCounter++;
		//alert("Total number of lessons in module are >>> " + lessonCounter);
	});
	//alert("Total number of modules in course are >>> " + moduleCounter);
	
	//alert("Total number of pages are >>> " + totalPageCounter);
	//gTotalPages = totalPageCounter;
	return isPageAvailable;
}

function fnJumpToPageByID(lPageId,lIsHideMenu) {
	clearInterval(checkblinkGlwBtn);
	if($("#clsNxtBtn").hasClass("clsGlowNxtBtn")){
		$("#clsNxtBtn").removeClass("clsGlowNxtBtn");
	}
	if($("#clsNxtBtn").hasClass("clsBlinkNxtBtn")){
		$("#clsNxtBtn").removeClass("clsBlinkNxtBtn");
	}	
	$('#contentFrame').html("")
	if($("#clsHelpBtn").hasClass("highlight")){
		removeHighlightHelp();
	}
	fnSetCurrSndObj(null);
	transcriptText.html("");
	
	if(lIsHideMenu == true){
		disablePopup();
	}
	
	fnShowPreLoader();
	var isPageAvailable = fnCurrentPageObj(lPageId);
	if(isPageAvailable){
		//$('#jquery_jplayer_1').jPlayer("clearMedia");
		//fnLoadPage(gCurrMod,gCurrLess,gCurrTop,gCurrPage,true);		
		if(gModuleArr[gCurrMod].Lessons[gCurrLess].Topics[gCurrTop].Pages[gCurrPage].attr("ISASSMTINTRO") == "Y"){
				//To Identify Assessment Intro Page
				if(gIsAssessmentCompleted){//Assessment completed
					gCurrPage = gModuleArr[gCurrMod].Lessons[gCurrLess].Topics[gCurrTop].Pages.length-1; //Load Result screen
					fnCurrentPageObj(gModuleArr[gCurrMod].Lessons[gCurrLess].Topics[gCurrTop].Pages[gCurrPage].attr("ID"));
				}else{
					//Assessment not completed
				}			
		}
		fnLoadPage(gCurrMod,gCurrLess,gCurrTop,gCurrPage,true);		
		//fnCheckAndLoadPage(gCurrMod, gCurrLess, gCurrTop, gCurrPage);
	}
}