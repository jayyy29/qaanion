// JavaScript Document
/*********** Player level constants and attributes are initialized here ********************/
var isMenuOpen = false;
function fnCreateMenu(){

	var closedNavigation = oXML.find("CLOSEDNAVIGATION").text().toLowerCase();;
	var menuStr = "<ul id='menu' class='menu'>";
	for(var i=0;i<gModuleArr.length;i++)
	{
		var modTitle
		if(gModuleArr[i].find('MODULEMENUTITLE').text()!="" && gModuleArr[i].find('MODULEMENUTITLE').text()!=undefined){
			modTitle = gModuleArr[i].find('MODULEMENUTITLE').text();
		}else{
			modTitle = gModuleArr[i].find('MODULETITLE').text();
		}
		//if(gModuleArr[i].isCompleted == "1")
		if(fCheckCompletion(gModuleArr[i],"Module"))
		{
			//Completed Module
			
			if(gCurrMod == i){
				menuStr += '<li class="firstLevel" level="1"><a id="visited" class="firstLevelTxt current-toggle-link-main" href="javascript:void(0);" style="width:94.5%; padding-top:1.5%;">'
				menuStr += '<div style="display:inline-block;width:99%;background-color:#acc3e0;padding-left: 3.5%;margin-left: -3.5%;"><div class="completedModule"></div><div style="width:4%;float: left;"><img class="complete" src="media/images/player/menu/sideArrow.png"/></div><div class="firstLevelTxtTitle menucurrentmodule" style="float:left;width:90%;font-size: 107.7%;color:#000;font-family: arial;">'+modTitle+'</div></div>';
				menuStr += '</a><ul class="sliding-section current-sliding-section">'
			}
			else{
				menuStr += '<li class="firstLevel" level="1"><a id="visited" class="firstLevelTxt toggle-link-main" href="javascript:void(0);" style="width:94.5%; padding-top:1.5%;">'
				menuStr += '<div style="display:inline-block;width:99%;background-color:#acc3e0;padding-left: 3.5%;margin-left: -3.5%;"><div class="completedModule"></div><div style="width:4%;float: left;"><img class="complete" src="media/images/player/menu/sideArrow.png"/></div><div class="firstLevelTxtTitle" style="float:left;width:90%;font-size: 107.7%;color:#000;font-family: arial;">'+modTitle+'</div></div>';
				menuStr += '</a><ul class="sliding-section">'
				
			}
		}else{
			//Non Completed Module
			if(gCurrMod == i){
				menuStr += '<li class="firstLevel" level="1"><a id="visited" class="firstLevelTxt current-toggle-link-main" href="javascript:void(0);" style="width:94.5%; padding-top:1.5%;">'
				menuStr += '<div style="display:inline-block;width:95%;background-color:#acc3e0;padding-left: 7.5%;margin-left: -3.5%;"><div style="width:4%;float: left;"><img src="media/images/player/menu/sideArrow.png"/></div><div class="firstLevelTxtTitle menucurrentmodule" style="float:left;width:90%;font-size: 107.7%;color:#8a5101;font-family: arial;">'+modTitle+'</div></div>';
				menuStr += '</a><ul class="sliding-section current-sliding-section">'
			}
			else{
				menuStr += '<li class="firstLevel" level="1"><a id="visited" class="firstLevelTxt toggle-link-main module" href="javascript:void(0);" style="width:94.5%; padding-top:1.5%;">'
				menuStr += '<div style="display:inline-block;width:95%;background-color:#acc3e0;padding-left: 7.5%;margin-left: -3.5%;"><div style="width:4%;float: left;"><img src="media/images/player/menu/sideArrow.png"/></div><div class="firstLevelTxtTitle" style="float:left;width:90%;font-size: 107.7%;color:#271919;font-family: arial;">'+modTitle+'</div></div>';
				menuStr += '</a><ul class="sliding-section">'
			}
		} 
		/*menuStr += '<li level="1"><a id="visited" class="current-toggle-link-main" href="javascript:void(0);">'
		menuStr += '<div style="display:inline-block;"><div style="width:6%;float: left;"><img src="media/images/player/menu/sideArrow.png"/></div><div style="float:left;width:88%;">'+modTitle+'</div></div>';
		menuStr += '</a><ul class="sliding-section">'*/
		for(var j=0;j<gModuleArr[i].Lessons.length;j++)
		{
			if(fCheckCompletion(gModuleArr[i].Lessons[j],"Lesson"))
			//if(gModuleArr[i].Lessons[j].isCompleted == "1")
			{
				//Completed Lesson
				if(gCurrMod == i && gCurrLess == j){
					//Lesson current Completed
					menuStr += '<li level="2"><a id = "visited" class="secondLevel current-toggle-link-sub LessonGradient" style="background-color:#cbd9ec;padding-left:10.8%;margin-left:1.6%;padding-top:0;padding-bottom:0;" href="javascript:void(0);">'
					menuStr += '<div style="disply:inline-block;"><div class="completedModule"></div><div style="float:left;width:4%;"><img class="complete" src="media/images/player/menu/White_Complete_Tick.png"/></div><div class="menucurrentlesson secondLevelTxt" style="float:left;width:92%;font-size: 107.7%;color:#8a5101;font-family: arial;">'+gModuleArr[i].Lessons[j].find("LESSONTITLE").text()+'</div></div>'
					menuStr += '</a><ul class="sub-menu">'
				}else{
					//Lesson Completed
					menuStr += '<li level="2"><a id = "visited" class="secondLevel toggle-link-sub LessonGradient" style="background-color:#cbd9ec;padding-left:10.8%;margin-left:1.6%;padding-top:0;padding-bottom:0;" href="javascript:void(0);">'
					menuStr += '<div style="disply:inline-block;"><div class="completedModule"></div><div style="float:left;width:4%;"><img  class="complete" src="media/images/player/menu/White_Complete_Tick.png"/></div><div class="secondLevelTxt" style="float:left;width:92%;font-size: 107.7%;color:#000;font-family: arial;">'+gModuleArr[i].Lessons[j].find("LESSONTITLE").text()+'</div></div>'
					menuStr += '</a><ul class="sub-menu">'
				}
			}else{
				//Lesson not completed
				if(gCurrMod == i && gCurrLess == j){
					// Lesson current
					menuStr += '<li level="2"><a class="secondLevel current-toggle-link-sub LessonGradient" style="background-color:#cbd9ec;padding-left:10.8%;margin-left:1.6%;padding-top:0;padding-bottom:0;" href="javascript:void(0);">'
					menuStr += '<div style="disply:inline-block;"><div style="float:left;width:4%;"><img src="media/images/player/menu/sideArrow.png"/></div><div class="menucurrentlesson secondLevelTxt" style="float:left;width:92%;font-size: 107.7%;color:#8a5101;font-family: arial;">'+gModuleArr[i].Lessons[j].find("LESSONTITLE").text()+'</div></div>'
					menuStr += '</a><ul class="sub-menu">'
				}
				else{
					//Lesson not completed
					menuStr += '<li level="2"><a class="secondLevel toggle-link-sub LessonGradient" style="background-color:#cbd9ec;padding-left:10.8%;margin-left:1.6%;padding-top:0;padding-bottom:0;" href="javascript:void(0);">'
					menuStr += '<div style="disply:inline-block;"><div style="float:left;width:4%;"><img src="media/images/player/menu/sideArrow.png"/></div><div style="float:left;width:92%;font-size: 107.7%;color:#271919;font-family: arial;" class="secondLevelTxt">'+gModuleArr[i].Lessons[j].find("LESSONTITLE").text()+'</div></div>'
					menuStr += '</a><ul class="sub-menu">'
				}
			}
			/*menuStr += '<li><a id = "visited" class="current-toggle-link-sub LessonGradient" href="javascript:void(0);">'
			menuStr += '<div style="disply:inline-block;"><div style="float:left;"><img src="media/images/player/menu/sideArrow.png"/></div><div style="float:left;width:80%;">'+gModuleArr[i].Lessons[j].find("LESSONTITLE").text()+'</div></div>'
			menuStr += '</a><ul class="sub-menu">'*/
			for(var k=0;k<gModuleArr[i].Lessons[j].Topics.length;k++)
			{
				if(fCheckCompletion(gModuleArr[i].Lessons[j].Topics[k],"Topic")){
				//if(gModuleArr[i].Lessons[j].Topics[k].isCompleted == "1"){
					//menuStr += '<li><a id="visited" class="child-toggle-link-sub" href="#">'+gModuleArr[i].Lessons[j].Topics[k].find('TOPICTITLE').text()+'</a><ul>'
				}else{
					//menuStr += '<li><a class="child-toggle-link-sub" href="#">'+gModuleArr[i].Lessons[j].Topics[k].find('TOPICTITLE').text()+'</a><ul>'
				}
				for(var l=0;l<gModuleArr[i].Lessons[j].Topics[k].Pages.length;l++)
				{
					var lPgId = gModuleArr[i].Lessons[j].Topics[k].Pages[l].attr("ID");
					//
					if(gModuleArr[i].Lessons[j].Topics[k].Pages[l].attr("SHOWINMENU")=="N"){
						continue;
					}
					
					if(gCurrPage == l && gCurrTop == k && gCurrLess == j &&	gCurrMod == i)
					{
						//for current page
						menuStr += '<li id="selected" pageId="'+lPgId+'"><a  class="forSelection"  style="width: 84%;">'
						//for current page completed
						//if(gModuleArr[i].Lessons[j].Topics[k].Pages[l].isCompleted == "1"){
						if(fCheckCompletion(gModuleArr[i].Lessons[j].Topics[k].Pages[l],"Page")){
							menuStr += '<div class="pageStyle" style="position:relative;"><div style="float:left;width: 4%;"><img class="complete" src="media/images/player/menu/White_Complete_Tick.png"/></div><div class="thirdLevelTxt" style="float:left;width: 91%;font-size: 107.7%;color:#8a5101;font-family: arial;">'+gModuleArr[i].Lessons[j].Topics[k].Pages[l].find('PAGETITLE').text()+'</div></div>'
						}else{
							menuStr += '<div class="pageStyle" style="position:relative;"><div style="float:left;width: 4%;"><img src="media/images/player/menu/menuBox.png"/></div><div class="thirdLevelTxt" style="float:left;width: 91%;font-size: 107.7%;color:#8a5101;font-family: arial;">'+gModuleArr[i].Lessons[j].Topics[k].Pages[l].find('PAGETITLE').text()+'</div></div>'
						}
						menuStr += '</a></li>'
					} else {
						// for completed page
						if(fCheckCompletion(gModuleArr[i].Lessons[j].Topics[k].Pages[l],"Page")){
						//if(gModuleArr[i].Lessons[j].Topics[k].Pages[l].isCompleted == "1"){
							menuStr += '<li class="pageSelect" id="'+lPgId+'" pageId="'+lPgId+'"  onclick="javascript:fnOnMenuItemClick(\''+lPgId+'\',true);"><a  class="forSelection"  style="cursor:pointer;width: 84%;color:#35ab4e;">'
							menuStr += '<div class="pageStyle" style="position:relative;"><div style="float:left;width: 4%;"><img class="complete" src="media/images/player/menu/White_Complete_Tick.png"/></div><div class="thirdLevelTxt" style="float:left;width: 91%;font-size: 107.7%;color:#000;font-family: arial;">'+gModuleArr[i].Lessons[j].Topics[k].Pages[l].find('PAGETITLE').text()+'</div></div>'
							menuStr += '</a></li>'
						}else{
							//for lock page
							if(closedNavigation == "true"){
								menuStr += '<li class="pageSelect pageDisable" id="'+lPgId+'" pageId="'+lPgId+'" onclick=""><a  class="forSelection"  style="cursor:default;width: 84%;">'
								menuStr += '<div class="pageStyle" style="position:relative;"><div style="float:left;width: 4%;"><img src="media/images/player/menu/menuBox.png"/></div><div class="thirdLevelTxt" style="float:left;width: 91%;font-size: 107.7%;color:#271919;border-bottom:1px dashed #000;font-family: arial;">'+gModuleArr[i].Lessons[j].Topics[k].Pages[l].find('PAGETITLE').text()+'</div></div>'
								menuStr += '</a></li>'
							}else{
							//for open page
								menuStr += '<li class="pageSelect" id="'+lPgId+'" pageId="'+lPgId+'" onclick="javascript:fnOnMenuItemClick(\''+lPgId+'\',true);"><a  class="forSelection"  style="cursor:pointer;width: 84%;">'
								menuStr += '<div class="pageStyle" style="position:relative;"><div style="float:left;width: 4%;"><img src="media/images/player/menu/menuBox.png"/></div><div class="thirdLevelTxt" style="float:left;width: 91%;font-size: 107.7%;color:#271919;font-family: arial;">'+gModuleArr[i].Lessons[j].Topics[k].Pages[l].find('PAGETITLE').text()+'</div></div>'
								menuStr += '</a></li>'
							}
						}
					}
					/* menuStr += '<li class="pageSelect" id="'+lPgId+'" pageId="'+lPgId+'" onclick="javascript:fnOnMenuItemClick(\''+lPgId+'\',true);"><a  class="forSelection"  style="cursor:pointer;width: 85%;">'
					menuStr += '<div class="pageStyle" style="position:relative;"><div style="float:left;width: 6%;"><img src="media/images/player/subBullet.png"/></div><div style="float:left;width: 91%;">'+gModuleArr[i].Lessons[j].Topics[k].Pages[l].find('PAGETITLE').text()+'</div></div>'
					menuStr += '</a></li>' */
				}
				//menuStr += '</ul></li>'
			}
			menuStr += '</ul></li>';
		}
		menuStr += '</ul></li>';
	}
	menuStr += '</ul>';
	$("#accordion-menu-wrapper").html(menuStr);
	//$("#accordion-menu-wrapper").hide();
	
	
	// Enable next page
	if(closedNavigation == "true"){
		var compId = $("#selected").attr("pageid")
		if(fCheckPageCompletion(compId)){
			var nextP = findNextPageId();
			if(nextP != ""){
				$("#"+nextP).addClass('isAvailable');
				$("#"+nextP+" .pageDisable").addClass('pageStyle');
				$("#"+nextP).bind("click", function(){

					fnOnMenuItemClick(nextP,true);
					
				});
			}
		}
	}

	fnAssignMenuEvents();
	//to open current lesson
	//setTimeout(function(){$(".current-toggle-link-main").trigger("click"); isMenuOpen = true;}, 100)
	//setTimeout(function(){$(".current-toggle-link-sub").trigger("click");isMenuOpen = true;}, 200)
	
	setTimeout(function(){
		$(".current-toggle-link-main").next("ul").show(); 
		$(".current-toggle-link-main").find("img").attr("src", "media/images/player/menu/downArrow.png");
		isMenuOpen = true;
	}, 100);
	setTimeout(function(){
		$(".current-toggle-link-sub").next("ul").show(); 
		$(".current-toggle-link-sub").find("img").attr("src", "media/images/player/menu/downArrow.png");
		isMenuOpen = true;
	}, 200);
	
}
function fnOnMenuItemClick(lPageId,lIsHideMenu){
	fnUnloadMenu(false)
	fnJumpToPageByID(lPageId,lIsHideMenu)
}
function findNextPageId(){
	var nextPageId = "";
	var currentPageFound = false;
	for(var i=0;i<gModuleArr.length;i++){
		for(var j=0;j<gModuleArr[i].Lessons.length;j++){
			for(var k=0;k<gModuleArr[i].Lessons[j].Topics.length;k++){
				for(var l=0;l<gModuleArr[i].Lessons[j].Topics[k].Pages.length;l++){
					if(currentPageFound){
						nextPageId = gModuleArr[i].Lessons[j].Topics[k].Pages[l].attr("ID");
						break;
					}
					if(gCurrPage == l && gCurrTop == k && gCurrLess == j &&	gCurrMod == i)
					{
						//gModuleArr[i].Lessons[j].Topics[k].Pages[l].attr
						currentPageFound = true
					}
					
				}
				if(nextPageId != ""){
					break;
				}
			}
			if(nextPageId != ""){
				break;
			}
		}
		if(nextPageId != ""){
			break;
		}
	}
	return nextPageId;
}


var dummyClick // is used to debug for menu
function fnAssignMenuEvents()
	{
	var selected = jQuery("#selected"); //current page id is selected
	var parentTL = jQuery(selected).parents("li:first");
	// below code is for Open current Page
	/*if(parentTL!=null){
			var innerUL = jQuery(parentTL).children("ul:first");
			if(innerUL.attr("class")!=null){
				parentTL = jQuery(parentTL).parents("li:first")
				jQuery(parentTL).children("ul:first").slideToggle(100);
				jQuery(parentTL).children("a:first").toggleClass("active-child-toggle-link-sub");
				//
				var checkElement = jQuery(innerUL);

				$('#menu ul:visible').not(checkElement.parentsUntil('#menu')).slideUp('normal');
				checkElement.slideDown('normal');
				//checkElement.parent().parent().show();
				//checkElement.parent().show();
				//checkElement.show();
				//$(parentTL).find(".sliding-section").show()
				checkElement.parent().find("img")[0].src = "media/images/player/menu/downArrow.png"
				checkElement.parent().parent().parent().find("img")[0].src = "media/images/player/menu/downArrow.png"
				dummyClick = checkElement
			} 
		}*/
	$(".sub-menu").hide();
	
	/*$(".current-sliding-section").show();
    $(".current_page_item .sub-menu").show();
	$(".current-toggle-link-sub").show(); */
    
	$('#menu li a').click(
		
		function() {
			var checkElement = $(this).next();
			dummyClick = checkElement
			if ((checkElement.is('ul')) && (checkElement.is(':visible'))) {
				checkElement.slideUp('normal');
				checkElement.removeClass('current-toggle-link-main');
				checkElement.addClass('toggle-link-main');
				//checkElement.find("img")[0].src = "media/images/player/menu/sideArrow.png"
				//fnChangeToCompleteStatus(checkElement.find("img.complete")[0], "media/images/player/menu/sideArrow.png")
				
				 checkElement.parent().find("img")[0].src = "media/images/player/menu/sideArrow.png"
				fnChangeToCompleteStatus(checkElement.parent().find("img.complete")[0], "media/images/player/menu/sideArrow.png") 
				//debugger; //Same click
				return false;
			}
			if ((checkElement.is('ul')) && (!checkElement.is(':visible'))) {
				$('#menu ul:visible').not(checkElement.parentsUntil('#menu')).slideUp('normal');
				if(!checkElement.hasClass('sub-menu')){
					// module
					$('#menu li a').removeClass('current-toggle-link-main');
					$('#menu li a').addClass('toggle-link-main')
					
					$('#menu li a').find("img")[0].src = "media/images/player/menu/sideArrow.png"
					fnChangeToCompleteStatus($('#menu li a').find("img.complete")[0], "media/images/player/menu/sideArrow.png")
					checkElement.parent().parent().find("li").each(function(){
						
						$(this).find("img")[0].src = "media/images/player/menu/sideArrow.png"
						fnChangeToCompleteStatus($(this).find("img.complete")[0], "media/images/player/menu/sideArrow.png");
					})
				
					checkElement.parent().find("img")[0].src = "media/images/player/menu/sideArrow.png"
					fnChangeToCompleteStatus(checkElement.parent().find("img.complete")[0], "media/images/player/menu/sideArrow.png")
					//debugger; //other click
				}else{
					checkElement.addClass('toggle-link-sub LessonGradient')
				}
				
			
				//IF length one 
				if($(checkElement).find("li").length == 2 && $($(dummyClick).parent()).attr("level") == "1"){
					// IF module has only 1 lesson and 1 page
					//Single Module with single lesson with single page
					if(isMenuOpen){
						var tempPgId = $($(dummyClick).find("[pageid]")).attr("pageid")
						fnOnMenuItemClick(tempPgId, true)
					}
				}else if($(checkElement).find("li").length == 1 && $($(dummyClick).parent()).attr("level") == "2"){
					// IF lesson has only 1 page
					//Single lesson with single page
					if(isMenuOpen){
						var tempPgId = $($(dummyClick).find("[pageid]")).attr("pageid")
						fnOnMenuItemClick(tempPgId, true)
					}
				}else{
					checkElement.slideDown('normal');
				}
				//checkElement.slideDown('normal');
				//Handling +/- sign for open/closing lesson
				checkElement.find("li").each(function(){
					if($(this).attr("level") == "2"){
						if($(this).find("ul").is(":visible")){
							if($(checkElement).find("li").length == 1){
								//Dont down arrow
								
								$(this).find("img")[0].src = "media/images/player/menu/menuBox.png"
								fnChangeToCompleteStatus($(this).find("img.complete")[0],"media/images/player/menu/White_Complete_Tick.png")
							}else{
								
								$(this).find("img")[0].src = "media/images/player/menu/downArrow.png"
								fnChangeToCompleteStatus($(this).find("img.complete")[0],"media/images/player/menu/downArrow.png")
							}
						}
					}
				})
				
				
				if( checkElement.parent().attr('level') == 1 ) {
					// Module Clicked
					
					checkElement.parent().find("img")[0].src = "media/images/player/menu/downArrow.png"
					//checkElement.parent().find("img")[0].addClass("open")
					if($(checkElement.parent().find("img")[0]).hasClass("complete")){
						fnChangeToCompleteStatus(checkElement.parent().find("img.complete")[0],"media/images/player/menu/downArrow.png")
					}
					
					if($(checkElement).find("li").length == 2 && $($(dummyClick).parent()).attr("level") == "1"){
						// IF module has only 1 lesson and 1 page
						//Single Module with single lesson with single page
						
						$(".menucurrentmodule").css("color","#015994")
						/* checkElement.parent().find("img")[0].src = "media/images/player/menu/sideArrow.png" */
						//checkElement.parent().find("img")[0].addClass("open")
						if($(checkElement.parent().find("img")[0]).hasClass("complete")){
							/* fnChangeToCompleteStatus(checkElement.parent().find("img.complete")[0],"media/images/player/menu/sideArrow.png") */
						}
					}
					
					
					//if(checkElement.parent().hasClass('module')){
						checkElement.parent().find("a").each(function(){
							if($(this).hasClass('forSelection')){
								$(this).removeClass('toggle-link-main');
					
								 $(this).find("img")[0].src = "media/images/player/menu/menuBox.png" 
								 fnChangeToCompleteStatus($(this).find("img.complete")[0], "media/images/player/menu/White_Complete_Tick.png") 
							}else{
								$(this).removeClass('toggle-link-main');
								$(this).addClass('current-toggle-link-main');
								/* $(this).find("img")[0].src = "media/images/player/menu/downArrow.png" */
							}
						});
					//}
				}else{
					
					checkElement.parent().parent().find("a").each(function(){
					
						if(!$(this).hasClass("secondLevel")){
							$(this).find("img")[0].src = "media/images/player/menu/menuBox.png"
							fnChangeToCompleteStatus($(this).find("img.complete")[0], "media/images/player/menu/White_Complete_Tick.png")
						}
					})
					
					checkElement.parent().find("img")[0].src = "media/images/player/menu/downArrow.png";
					if($(checkElement.parent().find("img")[0]).hasClass("complete")){
						fnChangeToCompleteStatus(checkElement.parent().find("img.complete")[0], "media/images/player/menu/downArrow.png")
					}
					//checkElement.parent().find("img")[0].addClass("open")
					if( checkElement.parent().attr('level') == 2 ){
						if($(checkElement).find("li").length == 1 && $($(dummyClick).parent()).attr("level") == "2"){
							// IF lesson has only 1 page
							//Single lesson with single page
							
							checkElement.parent().find("img")[0].src = "media/images/player/menu/menuBox.png";
							$(".menucurrentlesson").css("color","#015994")
							if($(checkElement.parent().find("img")[0]).hasClass("complete")){
								fnChangeToCompleteStatus(checkElement.parent().find("img.complete")[0], "media/images/player/menu/White_Complete_Tick.png")
							}
						}
					}
				}
				
				return false;
			}
	});

}
function fnChangeToCompleteStatus(elem, img){
	if($(elem).length>0){
		elem.src = img
	}else{
		//alert("else")
	}
}

function fnUnloadMenu(val){
	if(val){
		//dont play audio
	}else{
		if(!$("#playPauseID").hasClass("PLAYPAUSEDISABLEDCLSS"))
		{
			EnableFooterButtons(true);
			if(isAudioPlaying){
				fnPlayAudio();
				//fnEnableFooterButtons(true);
				isAudioPlaying=false //rename tempAudioPlayingStatus
				//$("#playPauseID").addClass("PAUSECLSS");
			}
			else
			fnPauseAudio()
		}
		else
		{
			EnableFooterButtons(true);
			$("#playPauseID").removeClass().addClass("PLAYPAUSEDISABLEDCLSS");
		}
	}

	$(".menuCover").empty();
	$(".menuCover").css("display","none");
	
} 