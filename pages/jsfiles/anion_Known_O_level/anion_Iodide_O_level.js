var currentDropper, currentClick, noOfClicksOnDropper = 2;

function initPage(){
	
	$(".dropper").bind("click",function(){
		
		if(!$(this).hasClass("disClick")){
			
			$(this).unbind("click");
			$(".instrText1").css("display","none");
			$(".testCompleted").css("display","none");
			
			
			if($(this).hasClass("dropper_HNO3"))
			{	
				var timeLine1 = new TimelineMax({onComplete:fnDropperSet});
				currentDropper = $(this);
				timeLine1.to($(this),0.2,{top:"34.3%"});
				timeLine1.to($(this),0.2,{left:"52.95%",top:"34.3%"});
				currentClick="dropper_HNO3";
				$(".instrText2").fadeIn(2000);
				
			}
			else if($(this).hasClass("dropper_AgNO3"))
			{	
				var timeLine1 = new TimelineMax();
				currentDropper = $(this);
				timeLine1.to($(this),0.2,{top:"34.3%"});
				timeLine1.to($(this),0.2,{left:"52.95%",top:"34.3%"});
				$(".reagent_AgNO3").css({"opacity":"1","cursor":"default"});
				currentClick="dropper_AgNO3";
				fnSecondDropper();
				$(".instrText2").css("display","none");
			}
			else if($(this).hasClass("dropper_NaOH"))
			{
				$(".instrText7").css("display","none");
				var timeLine1 = new TimelineMax();
				currentDropper = $(this);
				timeLine1.to($(this),0.2,{top:"34.3%"});
				timeLine1.to($(this),0.2,{left:"52.95%",top:"34.3%"});
				//$(".dropper_HNO3, .reagent_HNO3").css({"opacity":"0.5","cursor":"default"});
				$(".reagent_NaOH").css({"opacity":"1","cursor":"default"});
				currentClick="dropper_NaOH";
				fnThirdDropper();
				$(".instrText2").css("display","none");
				/*$(".instrText4").fadeIn(2000);*/
			}
		
		}
	});
}
function fnDropperSet(){ //first dropper function
	
	$(currentDropper).bind("click",function(){
		
		$(this).unbind("click")
		$(this).css("cursor","default");
		$(".instrText2").css("display","none");
		$(currentDropper).unbind("click");
		var timeLine2 = new TimelineMax({onComplete:fnExcessDropperSet});
		
		//Shaken
		timeLine2.to($(".PPT"),0.0,{display:"none"}); //previous drop PPT hide
		
		timeLine2.to($(".drops"),0.0,{display:"block",top:"53.4%"}); 
		timeLine2.to($(currentDropper).find(".dropperTip"),0.2,{top:"60%"},"-=0.5"); //Drop level decrease
		timeLine2.to($(".drops"),1.2,{top:"76%"});
		//timeLine2.to($(".firstPPT"),0.0,{display:"block"});
		timeLine2.to($(".drops"),0.0,{display:"none"});
		//timeLine2.to($(".catCompound"),0.2,{height:"26%"});
		
		timeLine2.to('.SolutionSprite',1,{backgroundPosition:"32.222% 0%",ease:SteppedEase.config(29)});
		timeLine2.to($(".PPT"),0.0,{display:"none"}); //previous drop PPT hide
		
		timeLine2.to($(".tube,.firstPPT,.secondPPT, .thirdPPT"),0.3,{transform:"rotate(10deg)"});
		timeLine2.to($(".tube,.firstPPT,.secondPPT, .thirdPPT"),0.3,{transform:"rotate(-10deg)"});
		timeLine2.to($(".tube,.firstPPT,.secondPPT, .thirdPPT"),0.3,{transform:"rotate(10deg)"});
		timeLine2.to($(".tube,.firstPPT,.secondPPT, .thirdPPT"),0.3,{transform:"rotate(-10deg)"});
		timeLine2.to($(".tube,.firstPPT,.secondPPT, .thirdPPT"),0.3,{transform:"rotate(10deg)"});
		timeLine2.to($(".tube,.firstPPT,.secondPPT, .thirdPPT"),0.3,{transform:"rotate(-10deg)"});
		timeLine2.to($(".tube,.firstPPT,.secondPPT, .thirdPPT"),0.3,{transform:"rotate(0deg)"});

		//-ms-transform: rotate(10deg); /* IE 9 */
		//-webkit-transform: rotate(10deg); /* Safari */
		timeLine2.to($(".firstPPT,.secondPPT,.thirdPPT"),0.0,{display:"none"});  //third drop PPT show
		
	})
}
function fnExcessDropperSet(){
	firstShakeEnd();	
}

function fnSecondDropper(){  //second dropper function
	$(".instrText2, .instrText3").css("display","none");
	$(".instrText4").css("display","block");
		
	$(currentDropper).bind("click",function(){
		$(this).unbind("click");
		$(this).css("cursor","default");
		$(".instrText4").css("display","none");
		var timeLine3 = new TimelineMax({onComplete:secondShakeCompleted})
		
		timeLine3.to($(".drops"),0.0,{display:"block",top:"53.4%"}); 
		timeLine3.to($(currentDropper).find(".dropperTip"),0.2,{top:"60%"},"-=0.5"); //Drop level decrease
		timeLine3.to($(".drops"),1.2,{top:"72.12%"});
		timeLine3.to($(".firstPPT"),0.0,{display:"block"});
		timeLine3.to($(".drops"),0.0,{display:"none"});
		
		timeLine3.to('.SolutionSprite',1,{backgroundPosition:"65.556% 0%",ease:SteppedEase.config(30)});
		
		timeLine3.to('.SolutionSprite', 0.3,{
			onComplete:fnShakeStart
		});
		function fnShakeStart(){
			$(".SolutionSprite").css("opacity","0");
			$(".clsYellowShake").css({"background":"url(pages/images/anion/yellowShake.png)","opacity":"1", "background-size":"100% 100%"});
		}
		
		timeLine3.to($(".tube"),0.3,{transform:"rotate(10deg)"});
		timeLine3.to($(".tube"),0.3,{transform:"rotate(-10deg)"});
		timeLine3.to('.SolutionSprite',0.3,{backgroundPosition:"66.667% 0%",ease:SteppedEase.config(1)},"-=0.3");
		timeLine3.to($(".tube"),0.3,{transform:"rotate(10deg)"});
		timeLine3.to($(".tube"),0.3,{transform:"rotate(-10deg)"});
		timeLine3.to($(".tube"),0.3,{transform:"rotate(10deg)"});
		timeLine3.to($(".tube"),0.3,{transform:"rotate(-10deg)"});		
		timeLine3.to($(".tube"),0.3,{transform:"rotate(0deg)"});		
		timeLine3.to($(".tube"), 0.4, { onComplete:fnShakeEnd });
			
		function fnShakeEnd(){
			setTimeout(function(){
				$(".SolutionSprite").css("opacity","1").fadeIn(150);				
				$(".clsYellowShake").css({"background":"url(pages/images/anion/yellowShake.png)","opacity":"0", "background-size":"100% 100%"}).fadeIn(150);
			},150);			
		}
		
	});
}
function fnThirdDropper(){  //third dropper function
	$(".instrText4").css("display","block");
		
	$(currentDropper).bind("click",function(){
		$(this).unbind("click");
		$(this).css("cursor","default");
		$(".instrText4").css("display","none");
		var timeLine3 = new TimelineMax({onComplete:thirdShakeCompleted});
		
		timeLine3.to($(".drops"),0.0,{display:"block",top:"53.4%"}); 
		timeLine3.to($(currentDropper).find(".dropperTip"),0.2,{top:"60%"},"-=0.5"); //Drop level decrease
		timeLine3.to($(".drops"),1.2,{top:"67.95%"});
		//timeLine3.to($(".firstPPT"),0.0,{display:"block"});
		timeLine3.to($(".drops"),0.0,{display:"none"});
		//timeLine3.to($(".catCompound"),0.2,{height:"69%"});
	
		
		
		//timeLine3.to($(".firstPPT,.secondPPT, .thirdPPT"),0.0,{display:"block",opacity:"1"});
		
		timeLine3.to('.SolutionSprite',1,{backgroundPosition:"98.889% 0%",ease:SteppedEase.config(29)});
		
		timeLine3.to($(".tube"),0.3,{transform:"rotate(10deg)"});
		timeLine3.to($(".tube"),0.3,{transform:"rotate(-10deg)"});
		timeLine3.to($(".tube"),0.3,{transform:"rotate(10deg)"});
		timeLine3.to($(".tube"),0.3,{transform:"rotate(-10deg)"});
		timeLine3.to($(".tube"),0.3,{transform:"rotate(10deg)"});
		timeLine3.to($(".tube"),0.3,{transform:"rotate(-10deg)"});
		timeLine3.to('.SolutionSprite',0.3,{backgroundPosition:"100% 0%",ease:SteppedEase.config(1)},"-=0.3");
		timeLine3.to($(".tube"),0.3,{transform:"rotate(0deg)"});
		//timeLine3.to($(".catCompound"),0.0,{background:"rgba(255,255,0,0.6)"}); 
		timeLine3.to($(".firstPPT,.secondPPT,.thirdPPT"),0.0,{display:"none"}); 
	
	});
}
function initPage1(){
	$(".instrText3").fadeIn(500);
	
	
	if(currentClick == "dropper_HNO3")
	{	
		$(".dropper_AgNO3,.reagent_AgNO3").removeClass("disClick");
		$(".dropper_HNO3,.reagent_HNO3").addClass("disClick");
		//
		$(".clsCationTable, .clsCationTable .row1").fadeIn(500);
		$(".dropper.dropper_AgNO3").css({"opacity":"1","cursor":"pointer"});
		$(".reagent_AgNO3").css({"opacity":"1","cursor":"default"});
		
	}
	else if(currentClick == "dropper_AgNO3")
	{	
		$(".instrText3").css("display","none");
		// $(".instrText7").fadeIn(500);   /* Tarun */
		//
		$(".dropper_AgNO3,.reagent_AgNO3").addClass("disClick");
		//$(".dropper_NaOH,.reagent_NaOH").removeClass("disClick");
		$(".clsAnaionTable, .clsCationTable .row2").fadeIn(500);
	/*	$(".dropper.dropper_NaOH").css({"opacity":"1","cursor":"pointer"});
		$(".reagent_NaOH").css({"opacity":"1","cursor":"default"}); */
	}
	/*else if(currentClick == "dropper_NaOH")
	 {
		//
		$(".instrText7").css("display","none");
		
		$(".dropper_NaOH,.reagent_NaOH").removeClass("disClick");
		
		$(".clsAnaionTable, .clsCationTable .row3").fadeIn(500);
		
		
	}*/
	$(".dropper dropper_NaOH disClick").css("cursor","default");
}
function firstShakeEnd()
{	
	var timeLine4 = new TimelineMax({onComplete:initPage1});
	timeLine4.to($(".dropper.dropper_HNO3"),0.2,{left:"15.4%",top:"34.3%"});
	timeLine4.to($(".dropper.dropper_HNO3"),0.2,{top:"61.04%"});
	
}
function secondShakeCompleted(){
	
	var timeLine4 = new TimelineMax({onComplete:initPage1});
	timeLine4.to($(".dropper.dropper_AgNO3"),0.2,{left:"36.3%",top:"34.3%"});
	timeLine4.to($(".dropper.dropper_AgNO3"),0.2,{top:"61.04%",onComplete:Agno3Disable});
	$(".imgPopup").css({"background":"url(pages/images/cation/popupImg/img017.jpg)", "background-size":"100% 100%"});
	$(".seePhotosHover").css("display","block");
}
function Agno3Disable(){
	$(".dropper.dropper_AgNO3, .reagent_AgNO3").css({
		"opacity":"0.5"
	});
	fnTestCompleted();  // Tarun
}
function thirdShakeCompleted(){
	
	var timeLine5 = new TimelineMax();
	timeLine5.to($(".dropper.dropper_NaOH"),0.2,{left:"22.38%",top:"34.3%"});
	timeLine5.to($(".dropper.dropper_NaOH"),0.2,{top:"61.04%",onComplete:fnTestCompleted});
	$(".imgPopup").css({"background":"url(pages/images/cation/popupImg/img019.jpg)", "background-size":"100% 100%"});
	$(".seePhotosHover").css("display","block");
}
function fnTestCompleted(){
	
	if(IdentityShown == "yes" || (IdentityShown == "no" && solutionWindow ==  "no")){
		anionTestCmpltFlg = true;
		/*if(cationTestCmpltFlg){
			fnNext_UknownSol(); //Test next unknown solution
		}else{
			fnTest_Cation(); //show cation 
		}*/
		fnTest_Cation();
	}else{
		if(IdentityShown == "no" && solutionWindow ==  "yes")
		{
			$(".solutionPatch").show();
		}
	}
		
	
	$(".row3").css("display","table-row").fadeIn(500);
	$(".reagent_NaOH, .dropper.dropper_NaOH").css({"opacity":"0.5","cursor":"default"});
	
}
initPage();