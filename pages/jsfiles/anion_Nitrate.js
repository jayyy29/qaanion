var currentDropper, currentClick;
var completedTest;
var bottleComp=1;
var twoBottlesCmp =2;
function initPage(){
	completedTest ="dropperNaoh";
	
	$(".dropper").bind("click",function(){
		if(!$(this).hasClass("disableDrop")){
			$(".dropper").addClass("disableDrop");
			$(".testCompleted_Naoh,.testCompleted_NH3").css("display","none");
			$(".instrText1").css("display","none");
			
			$(".dropDownList").prop("disabled", false).css("cursor","pointer");
			if($(this).hasClass("dropperNaoh"))
			{	//timeLine1
				bottleComp++;
				var timeLine1 = new TimelineMax({onComplete:fnDropperSet});
				currentDropper = $(this);
				timeLine1.to($(this),0.2,{top:"32.7%"});
				timeLine1.to($(this),0.2,{left:"52.95%",top:"32.7%"});
				$(".dropperNh3, .reagentNh3").css({"opacity":"0.5","cursor":"default"});;
				currentClick="dropperNaoh";
				$(".dropperNaoh").addClass("completed");
			}
		}
	});
}
function fnDropperSet(){
	
	$(".instrText2").fadeIn(500);
	$(currentDropper).bind("click",function(){
		
		$(this).css("cursor","default");
		$(".dropperNaoh").css("cursor","default");
		$(".instrText2").css("display","none");
		$(currentDropper).unbind("click");
		var timeLine2 = new TimelineMax({onComplete:fnExcessDropperSet});
		
		//Shaken
		timeLine2.to($(".PPT"),0.0,{display:"none"}); //previous drop PPT hide
		
		timeLine2.to($(".drops"),0.0,{display:"block",top:"53.4%"}); 
		timeLine2.to($(currentDropper).find(".dropperTip"),0.2,{top:"45.2%"},"-=0.5"); //Drop level decrease
		timeLine2.to($(".drops"),1.2,{top:"74.65%"});
		timeLine2.to($(".firstPPT"),0.0,{display:"block"});
		timeLine2.to($(".catCompound"),0.2,{height:"25%"}); //tube fill
		
		timeLine2.to($(".drops"),0.0,{display:"block",top:"53.4%"}); 
		timeLine2.to($(currentDropper).find(".dropperTip"),0.2,{top:"55.5%"},"-=0.5"); 
		timeLine2.to($(".drops"),1.2,{top:"73.5%"});
		timeLine2.to($(".secondPPT"),0.0,{display:"block"});
		timeLine2.to($(".catCompound"),0.2,{height:"30%"});
		
		timeLine2.to($(".drops"),0.0,{display:"block",top:"53.4%"}); 
		timeLine2.to($(currentDropper).find(".dropperTip"),0.2,{top:"60.8%"},"-=0.5"); 
		timeLine2.to($(".drops"),1.2,{top:"72.4%"});
		timeLine2.to($(".thirdPPT"),0.0,{display:"block"});
		timeLine2.to($(".catCompound"),0.2,{height:"35%"}); //tube fill
	
		timeLine2.to($(".drops"),0.0,{display:"none"});
		timeLine2.to($(".tube,.firstPPT,.secondPPT, .thirdPPT"),0.3,{transform:"rotate(10deg)"});
		
		timeLine2.to($(".tube,.firstPPT,.secondPPT, .thirdPPT"),0.3,{transform:"rotate(-10deg)"});
		timeLine2.to($(".tube,.firstPPT,.secondPPT, .thirdPPT"),0.3,{transform:"rotate(10deg)"});
		timeLine2.to($(".tube,.firstPPT,.secondPPT, .thirdPPT"),0.3,{transform:"rotate(-10deg)"});
		timeLine2.to($(".tube,.firstPPT,.secondPPT, .thirdPPT"),0.3,{transform:"rotate(10deg)"});
		timeLine2.to($(".tube,.firstPPT,.secondPPT, .thirdPPT"),0.3,{transform:"rotate(-10deg)"});
		timeLine2.to($(".tube,.firstPPT,.secondPPT, .thirdPPT"),0.3,{transform:"rotate(0deg)"});

		//-ms-transform: rotate(10deg); /* IE 9 */
		//-webkit-transform: rotate(10deg); /* Safari */
		timeLine2.to($(".firstPPT,secondPPT,.thirdPPT"),0.0,{display:"block"});  //third drop PPT show
	
	})
}
function fnExcessDropperSet(){
	firstShakeEnd();
}

function firstShakeEnd()
{	
	
	var timeLine5 = new TimelineMax();
	timeLine5.to($(".dropper.dropperNaoh"),0.2,{left:"36.05%",top:"32.7%",cursor:"default"});
	timeLine5.to($(".dropper.dropperNaoh"),0.2,{top:"61.04%",onComplete:fnDisReagentBtl});
}	
	if(currentClick == "dropperNaoh")
	{	
		//$(".seePhotosHover").css("display","block");
		//$(".dropper").css("cursor","pointer");
	}
	function fnDisReagentBtl(){
		$(".reagentNaoh").css("opacity","0.5");
		$(".dropper").css("opacity","0.5");
		$(".instrText3").fadeIn(500);
		$(".clsAlFoilsBowl").css("cursor","pointer").click(function(){
				
				$(".seePhotosHover").css("display","none");
				$(this).addClass("clsOneFoilBowl").css("display","block");
				$(this).off("click").css({cursor:"default",onComplete:alFoilMove});
				$(".instrText3").fadeOut(500);
		});
		
	}
	
	function alFoilMove(){
		$(".aluFoilPaper").css("display","block");
		var timeLine8 = new TimelineMax()
		timeLine8.to($(".aluFoilPaper"),0,{top:"49.9%"});
		timeLine8.to($(".aluFoilPaper"),0,{display:"block",left:"54.1%",top:"49.9%"});
		timeLine8.to($(".aluFoilPaper"),1,{top:"76.9%",onComplete:warmTestTube});
	}
	
	function warmTestTube(){
		$(".instrText3a").fadeIn(500);
		
		setTimeout(function(){
			HolderMoveLeft();
		},0);
	}
	
	function HolderMoveLeft(){
		var timeLine7 = new TimelineMax();
		timeLine7.to($(".clsHolder"),0,{top:"60.4%"});
		timeLine7.to($(".clsHolder"),0,{display:"block",left:"52.7%",top:"60.4%",onComplete:clickTubeToWarm});
	}
	function clickTubeToWarm(){
		$(".clsClickBurner,.svgBurner").show();
		$(".svgBurner").css("cursor","pointer").click(function(){
			$(this).off("click").css("cursor","default");
			$(".clsHolder").css("display","block");
			$(".instrText3").fadeOut(500);
		$(".instrText3a").css("display","none");
		$(".clsHolder").css("display","none");
		$(".tube").css("display","none");
		$(".clsTube_Holder").css("display","block");
		fnFlame();
		$(".aluFoilPaper").css("display","none");
		setTimeout(function(){fnTubeHolderMove();}, 0);
		});
	}
	
	function fnFlame(){
		
		$('.clsflame').css("display","block");
		var timeLine = TweenMax.to('.clsflame',1,{repeat:-1,backgroundPosition:"100% 0%",ease:SteppedEase.config(2)});
	}
	function fnTubeHolderMove(){
		
		var timeLine3 = new TimelineMax();
		timeLine3.to($(".clsTube_Holder"),0,{top:"41.3%"});
		timeLine3.to($(".clsTube_Holder"),0,{display:"block",left:"65%",top:"41.3%",onComplete:fnLitmusBowl});
		
	}
	function fnLitmusBowl(){
		setTimeout(function(){
			$(".Effervescence").css("display","block");
			$(".vapours").css("display","block");
			$(".clsCationTable, .clsCationTable .row1").fadeIn(500);
		}, 700);
		$(".instrText4").fadeIn(500);
		$(".clsLitmusBowl").css("cursor","pointer").click(function(){
			$(this).addClass("clsLitmusBowlOne");
			$(this).off("click").css("cursor","default");
			$(".instrText3").css("display","none");
			$(".instrText4").css("display","none");
			$(".clsLitmusPaperMove").css("display","block");
			setTimeout(function(){fnLitmusMove();}, 0);
		});
	}
	
	function fnLitmusMove(){
		var timeLine6 = new TimelineMax();
		timeLine6.to($(".clsLitmusPaperMove"),0,{top:"39%"});
		timeLine6.to($(".clsLitmusPaperMove"),0,{display:"block",left:"67.5%",top:"39%",onComplete:litmusAnimComplete});
	}
	
	function litmusAnimComplete(){
		$(".clsLitmusTextPatch").fadeIn(500).css("display","table");
		setTimeout(function(){
			$(".clsLitmusTextPatch").css("display","none");
			var timeLine1 = TweenMax.to('.clsLitmusPaperMove',3.2,{backgroundPosition:"100% 0%",ease:SteppedEase.config(78),onComplete:fnTestCompleted});
		},2200);	
	}
	
	function fnTestCompleted(){
		$(".imgPopup").css({"background":"url(pages/images/cation/popupImg/img129.jpg)", "background-size":"100% 100%"});
		$(".seePhotosHover").css("display","block");
		$(".clsCationTable .row2").fadeIn(500);
		setTimeout(function(){
			if(IdentityShown.toLowerCase() == "yes" ||(IdentityShown.toLowerCase() == "no" && solutionWindow.toLowerCase() ==  "no")){					
				anionTestCmpltFlg = true;
				fnTest_Cation(); //show cation 
			}else{
				$(".solutionPatch").show();
			}
		}, 500);
	}
initPage();

