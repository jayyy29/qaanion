var currentDropper, currentClick;
var completedTest;
var bottleComp=1;
var twoBottlesCmp =2;
function initPage(){
	completedTest ="dropperNaoh";
	
	$(".dropper").bind("click",function(){
		if(!$(this).hasClass("dropperLimewater")){
			//$(".dropper").addClass("disableDrop");
			$(".testCompleted_Naoh,.testCompleted_NH3").css("display","none");
			$(".instrText1").css("display","none");
			$(".instrText2").fadeIn(500);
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
	$(currentDropper).off("click").on("click",function(){
		$(this).css("cursor","default");
		$(".dropperNaoh").css("cursor","default");
		$(".instrText2").css("display","none");
		$(this).off("click");
		var timeLine2 = new TimelineMax({onComplete:fnExcessDropperSet});
		
		//Shaken
		timeLine2.to($(".PPT"),0.0,{display:"none"}); //previous drop PPT hide
		
		timeLine2.to($(".drops"),0.0,{display:"block",top:"53.4%"}); 
		timeLine2.to($(currentDropper).find(".dropperTip"),0.2,{top:"45.2%"},"-=0.5"); //Drop level decrease
		timeLine2.to($(".drops"),1,{top:"74.8%"});
		timeLine2.to($(".firstPPT"),0.0,{display:"block"});
		timeLine2.to($(".catCompound"),0.2,{height:"25%"}); //tube fill
		
		setTimeout (function(){
			startVapours();
		},1000);
		
		timeLine2.to($(".drops"),0.0,{display:"block",top:"53.4%"}); 
		timeLine2.to($(currentDropper).find(".dropperTip"),0.2,{top:"50.5%"},"-=0.5"); 
		timeLine2.to($(".drops"),1,{top:"73.5%"});
		timeLine2.to($(".secondPPT"),0.0,{display:"block"});
		timeLine2.to($(".catCompound"),0.2,{height:"28%"});
		
		timeLine2.to($(".drops"),0.0,{display:"block",top:"53.4%"}); 
		timeLine2.to($(currentDropper).find(".dropperTip"),0.2,{top:"56.5%"},"-=0.5"); 
		timeLine2.to($(".drops"),1,{top:"73.05%"});
		timeLine2.to($(".thirdPPT"),0.0,{display:"block"});
		timeLine2.to($(".catCompound"),0.2,{height:"31%"}); //tube fill
	
		timeLine2.to($(".drops"),0.0,{display:"block",top:"53.4%"}); 
		timeLine2.to($(currentDropper).find(".dropperTip"),0.2,{top:"61.9%"},"-=0.5"); 
		timeLine2.to($(".drops"),1,{top:"72.4%"});
		timeLine2.to($(".thirdPPT"),0.0,{display:"block"});
		timeLine2.to($(".catCompound"),0.2,{height:"34%"}); //tube fill
		
		timeLine2.to($(".drops"),0.0,{display:"block",top:"53.4%"}); 
		timeLine2.to($(currentDropper).find(".dropperTip"),0.2,{top:"65.8%"},"-=0.5"); 
		timeLine2.to($(".drops"),1,{top:"71.5%"});
		timeLine2.to($(".thirdPPT"),0.0,{display:"block"});
		timeLine2.to($(".catCompound"),0.2,{height:"37%"}); //tube fill
		
		timeLine2.to($(".drops"),0.0,{display:"none"});
		timeLine2.to($(".tube"),0.3,{transform:"rotate(10deg)"});
		
		timeLine2.to($(".tube"),0.3,{transform:"rotate(-10deg)"});
		timeLine2.to($(".tube"),0.3,{transform:"rotate(10deg)"});
		timeLine2.to($(".tube"),0.3,{transform:"rotate(-10deg)"});
		timeLine2.to($(".tube"),0.3,{transform:"rotate(10deg)"});
		timeLine2.to($(".tube"),0.3,{transform:"rotate(-10deg)"});
		timeLine2.to($(".tube"),0.3,{transform:"rotate(0deg)"});

		//-ms-transform: rotate(10deg); /* IE 9 */
		//-webkit-transform: rotate(10deg); /* Safari */
		timeLine2.to($(".firstPPT,secondPPT,.thirdPPT"),0.0,{display:"block"});  //third drop PPT show
	
	})
}

function startVapours(){
	$(".clsBubbles").css("display","block");
	var timeLine = TweenMax.to('.clsBubbles',1,{repeat:-1,backgroundPosition:"100% 0%",ease:SteppedEase.config(25)});
	
	$(".vapours").css("display", "block");
	var timeLine_bub1 = TweenMax.to('.vapours', 1, {
		repeat: -1,
		backgroundPosition: "100% 0%",
		ease: SteppedEase.config(79)
	});
}

function fnExcessDropperSet(){
	firstShakeEnd();
}

function firstShakeEnd()
{	
	
	var timeLine5 = new TimelineMax();
	timeLine5.to($(".dropper.dropperNaoh"),0.2,{left:"37.05%",top:"32.7%",cursor:"default"});
	timeLine5.to($(".dropper.dropperNaoh"),0.2,{top:"61.04%",onComplete:fnReagentDisable});
	$(".instrText3").fadeIn(500);
	$(".dropperLimewater, .reagentLimewater").css({"display":"block","opacity":"1"});
	$(".dropperLimewater").on("click");
	
	if(currentClick == "dropperNaoh")
	{	
		$(".clsCationTable, .clsCationTable .row1").fadeIn(500);
		
		$(".dropper").css("cursor","pointer");
	}
	
	$(".dropperLimewater").css("cursor","pointer").click(function(){
		$(".dilAcitTubetext").fadeIn(200);
		$(".vapours").css("display","none");
		$(this).off("click").css({onComplete:fnLimewater_dilAcid});
		$(".tube").fadeOut(100);
		$(".imgCO3_solu").fadeIn(500);
		$(".instrText3").fadeOut(500);		
	});
	
	function fnLimewater_dilAcid(){
		$(".imgCO3_solu").css("display","none");
		fnbubbleImgs();
	}
	
	function fnbubbleImgs(){	
		setTimeout(function(){
			$(".imgCO3_solu").css("display","none");
			
			$(".imgLimeWater_CO3").css("opacity","1");
			setTimeout(function(){
				$(".imgLimeWater_CO3").css("opacity","0");			
				$(".imgLimeWater_CO3_bubbleS1_WhitePPt").css("opacity","1");
				$(".whitePPTtext").fadeIn(500,function(){
					fnTestCompleted();
					$(".clsCationTable .row2").fadeIn(500);
				});
			}, 2200);
			$(".imgLimeWaterBubbbleS").fadeIn(700);			
			
		},50);
	}

	
	function fnTestCompleted(){
		$(".dropperLimewater").css("cursor","default").on("click");
		setTimeout(function(){
			if(IdentityShown.toLowerCase() == "yes" ||(IdentityShown.toLowerCase() == "no" && solutionWindow.toLowerCase() ==  "no")){
				
				anionTestCmpltFlg = true;
				fnTest_Cation(); //show cation 
			}else{
				$(".solutionPatch").show();
			}
		}, 500);
	}
}

function fnReagentDisable(){
	$(".dropper.dropperNaoh").css("opacity","0.5");
	$(".reagentNaoh").css("opacity","0.5");
}
initPage();

