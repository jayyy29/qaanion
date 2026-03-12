/********************************************/
//*Slider functionality using masterTimeline**//
//*Generated timline object to work for slider**//
/********************************************/	
//Generate masterTimeline
var isMasterWithAudio = false
function fnOnAudioComplete(){
}
function generateTimeLine(){
	isMasterWithAudio = false
	var prevTime=0;
	var curTime=0;
	var diff=0;
	$( "#slider" ).slider({ disabled: false }).draggable('enable');
	$(".ui-slider ,.ui-slider-handle").css("cursor","pointer");
	var curTime=0;
	//to reset slider
		
	TweenMax.killAll();
	resetSlider();
	
	masterTimeline=new TimelineMax({ paused:true,onUpdate:updateSlider,onComplete:function(){try{fnOnAudioComplete();}catch(e){}/*This function need to define in all pages for Audio/slider Completion*/ if(currentAudioObj!=0){onTimelineEnd();} }});	
	masterTimeline.clear();
	$.each(updateContentArray, function (key, currenrCue) {
			curTime=(parseFloat(currenrCue.time)).toFixed(2);
			diff=curTime-parseFloat(prevTime);
			prevTime=curTime;			
			if(diff>0)	
			masterTimeline.to($(''), 0, {delay:diff});
			
			if(updateContentArray[key].transcript != "" && updateContentArray[key].transcript!= undefined){
				masterTimeline.to($("#transcripttext"),0,{text:updateContentArray[key].transcript},curTime);
			}
			if(updateContentArray[key].hide != "" && updateContentArray[key].hide!= undefined){
				var hideStr=$(""+updateContentArray[key].hide+"");
				masterTimeline.to(hideStr, 0.2, {autoAlpha:0},curTime);	
			}
			
			
			if(updateContentArray[key].show != "" && updateContentArray[key].show!= undefined){
					var showStr=$(""+updateContentArray[key].show+"");
					masterTimeline.to(showStr, 0.2, {autoAlpha:1},curTime);
			}
			if(updateContentArray[key].event !="" && updateContentArray[key].event!= undefined){
				//console.log("updateContentArray[key].event"+updateContentArray[key].event+"..curTime="+curTime);
				funArray=updateContentArray[key].event.split("),");
				$.each(funArray,function(key,val){
					var parameters="";
					 if(val.indexOf(")")==-1)
					 {
						parameters=val.substring((val.indexOf("(")+1),(val.length));
					 }
					 else
					 {
						parameters=val.substring((val.indexOf("(")+1),(val.length-1));
					 }
					var functionName=val.substr(0,val.indexOf("("));
					masterTimeline.call(eval(functionName),parameters.split(","),curTime);
				})
				
			}			
			if(updateContentArray[key].addClass !="" && updateContentArray[key].addClass!= undefined){
					$.each(currenrCue.addClass, function (key, classTarget) {	
							var target=$(""+classTarget.target+"");
							var className="+="+classTarget.className;	
							masterTimeline.set(target, {className:className});
							
								
				 });
				
			
			}		
			if(updateContentArray[key].removeClass !="" && updateContentArray[key].removeClass!= undefined){
					$.each(currenrCue.removeClass, function (key, classTarget) {	
						if(classTarget.className=="")
							{
									var target=$(""+classTarget.target+"");
									masterTimeline.set(target, {className:""});
							}
							else
							{
								var target=$(""+classTarget.target+"");
								var className="-="+classTarget.className;	
								masterTimeline.set(target, {className:className});
							}
							
							
							
				 });
				
			}
			
			if(updateContentArray[key].removeClass =="" && updateContentArray[key].removeClass!= undefined){
				
				$.each(currenrCue.removeClass, function (key, classTarget) {	
							var target=$(""+classTarget.target+"");
							var className="-="+$(target).attr("class");	
							masterTimeline.set(target, {className:className});
							
				 });
			}
			if(currenrCue.animation !="" && currenrCue.animation != undefined){
				var animationCount=0;
				var activityduration=0;
				$.each(currenrCue.animation, function (key, animationObj) {	
					var target=$(""+animationObj.target+"");
					var activity=animationObj.activity;		
					var insertpos = masterTimeline.duration();
					activityduration=(parseFloat(activityduration)+parseFloat(animationObj.duration));
					
					animationCount=(animationCount+1);
					if(animationCount>1)
					{
						masterTimeline.to(target, animationObj.duration, {css:activity},curTime);
					}
					else
					{
						masterTimeline.to(target, animationObj.duration, {css:activity},curTime);
						/*below line is used to play animation one by one in case of multimuple animation at same time*/
						/*masterTimeline.to(target, animationObj.duration, {css:activity},(curTime+activityduration));*/
					}
								
									
			   });
			}				
		
		
	 });
		
}	
	

function fnProgressBar(){
	$( "#slider" ).slider({
		range: "min",
		start:function(event, ui){
			//audioObjRef.pause();
			audioObjRef.pause();
			masterTimeline.pause();
		},
		slide: function ( event, ui ) {
			masterTimeline.pause();
			var currTime=((ui.value*masterTimeline.duration())/100).toFixed(2);
			audioObjRef.currentTime =currTime;
			currentAudioObj=1;
			
			//adjust the masterTimeline's progress() based on slider value
			masterTimeline.progress(((ui.value)/100));
			masterTimeline.play();
			bAudioPlaying=true;
			$('#clsPlayPauseBtn').removeClass("clsPlayDisable clsPlay").addClass("clsPause");
		},
		 stop: function( event, ui ) {
			try
			{
				/*audioPlayer.duration  to masterTimeline.duration()*/							
				var currTime=(((ui.value*masterTimeline.duration())/100).toFixed(2));
				audioObjRef.currentTime =currTime;
				currentAudioObj=0;
				
				/*Function to seek the masterTimeline to specific time*/				
				masterTimeline.seek(currTime);			
				//To check if play button is enable or not                
				if($("#clsPlayPauseBtn").hasClass("clsPlay")){
					audioObjRef.pause();
					masterTimeline.pause();
				}else{
					audioObjRef.play();
					masterTimeline.play();
				}
				if(ui.value==100){												
					onTimelineEnd();
					//fnOnAudioComplete();/*This function need to define in all pages for Audio/slider Completion*/
				}
				
			}
			catch(e)
			{
				
			}
		 }			
	}).draggable();/*Added to solve touch and drag slider issue on touch devices.Use library jquery-ui-touch-punch.js*/
	
}
	
	
function fnEnableGlobalSlider(){
	$( "#slider" ).slider({ disabled: false }).draggable("enable");
	$(".ui-slider ,.ui-slider-handle").css("cursor","pointer");

}
function fnDisableGlobalSlider()
{	
	$( "#slider" ).slider({ disabled: true }).draggable("disable");
	$(".ui-slider ,.ui-slider-handle").css("cursor","default");
}
//function gets called on masterTimeline update function  
function updateSlider(){
	
	// console.log(audioObjRef.currentTime);    
	/*for Playpause reply button*/
	$("#id_sliderContainer").css("opacity","1");
	currentAudioObj=1;
	if(currentAudioObj!=0)
	{
		/*$("#clsReplay").css({"opacity":"0","z-index":"0"});
		$('#clsReplay').css('display', 'none');
		$("#clsPlayPauseBtn").css("opacity","1");*/
	}
	
	 var perDone = Math.round((masterTimeline.progress())*100);
	 var curtim=((perDone*masterTimeline.duration())/100);
	 
	 /* ------------------------ */
	 /*Added to solve Audio repeat issue on Mac safari*/
	 var Audiocompleted=false;
	 if(audioObjRef!="" && curtim>audioObjRef.duration && audioObjRef.currentTime>0){		
		Audiocompleted=true;	
	 }
	if(!isAudioPlaying)
	{
	  if(masterTimeline.duration()>0)
		$( "#slider" ).slider( "value", perDone ); 
	}
	else
	{
		isAudioPlaying=true;
	}
	/* ------------------------ */
	/*To solve the audio pause issue*/
	/*if(!Audiocompleted)
	{		
		if (audioObjRef.paused && audioObjRef.currentTime>0) {
			audioObjRef.currentTime =curtim;
			audioObjRef.play();
			masterTimeline.play();			
		}
	}	*/
	/* ------------------------ */
		
	/*
	//To solve the audio crashed issue on Firefox
	 var isFirefox = typeof InstallTrigger !== 'undefined';   // Firefox 1.0+
	 if (isFirefox) {
			if (audioObjRef.paused) {
					audioObjRef.currentTime =curtim;
					audioObjRef.play();
					masterTimeline.play();			
			}	 
	 }
	 */

}
  function onTimelineEnd(){
		audioObjRef.pause(); /* ------Added to solve repeat issue on Mac safari------------------ */
		masterTimeline.seek(audioObjRef.duration);
		fnDisablePlay();
		if(gModuleArr[gCurrMod].Lessons[gCurrLess].Topics[gCurrTop].Pages[gCurrPage].attr("SLIDERENABLEDEND") == "T"){
			$("#id_sliderContainer").css("opacity","1");
			currentAudioObj=0;
		}else{
		
			audioObjRef.src = "";
			masterTimeline.play();
			$("#id_sliderContainer").css("opacity","0.4");
			$("#ctrl_slider a").css("cursor","default")
			isAudioPlaying = false;
			$("#playPauseID").removeClass().addClass("PLAYPAUSEDISABLEDCLSS");
			$( "#slider" ).slider({ disabled: true }).draggable("disable");
			$(".ui-slider ,.ui-slider-handle").css("cursor","default");
			$("#playPauseID").off("click");
			$("#slider").slider( "value","100"); 
			TweenMax.killAll(); 
			setPlayPauseButtonState("TRUE");
		}			
  }
  
 function resetSlider(){
	$("#slider" ).slider( "value","0"); 
	TweenMax.killAll();
 }
 function matchAudioTimeWithTimeline(){
	if(isMasterWithAudio){
		return;
	}
	isMasterWithAudio = true;
	//console.log(audioObjRef.duration+"  "+masterTimeline.duration())
 		//this if is for making masterTimeline and audio duration equal
		//masterTimeline._duration = audioObjRef.duration
		if(!isNaN(audioObjRef.duration) ){
			//isFirst=false;			
			var timeval=(parseFloat(audioObjRef.duration)-parseFloat(masterTimeline.duration()));
			if(timeval>0){
				//console.log("timeval  "+timeval)
				masterTimeline.add(TweenLite.to($(""),timeval.toFixed(2),{opacity:1}));
			}
		} 
 }