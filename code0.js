gdjs._491Code = {};
gdjs._491Code.localVariables = [];
gdjs._491Code.idToCallbackMap = new Map();
gdjs._491Code.GDv1Objects1= [];
gdjs._491Code.GDv1Objects2= [];
gdjs._491Code.GDv22Objects1= [];
gdjs._491Code.GDv22Objects2= [];
gdjs._491Code.GDv3Objects1= [];
gdjs._491Code.GDv3Objects2= [];
gdjs._491Code.GDb1Objects1= [];
gdjs._491Code.GDb1Objects2= [];


gdjs._491Code.mapOfGDgdjs_9546_9595491Code_9546GDb1Objects1Objects = Hashtable.newFrom({"b1": gdjs._491Code.GDb1Objects1});
gdjs._491Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("b1"), gdjs._491Code.GDb1Objects1);
gdjs.copyArray(runtimeScene.getObjects("v1"), gdjs._491Code.GDv1Objects1);
{for(var i = 0, len = gdjs._491Code.GDv1Objects1.length ;i < len;++i) {
    gdjs._491Code.GDv1Objects1[i].play();
}
}
{for(var i = 0, len = gdjs._491Code.GDb1Objects1.length ;i < len;++i) {
    gdjs._491Code.GDb1Objects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("b1"), gdjs._491Code.GDb1Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._491Code.mapOfGDgdjs_9546_9595491Code_9546GDb1Objects1Objects, runtimeScene, true, false);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "vv2", true);
}
}

}


};

gdjs._491Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._491Code.GDv1Objects1.length = 0;
gdjs._491Code.GDv1Objects2.length = 0;
gdjs._491Code.GDv22Objects1.length = 0;
gdjs._491Code.GDv22Objects2.length = 0;
gdjs._491Code.GDv3Objects1.length = 0;
gdjs._491Code.GDv3Objects2.length = 0;
gdjs._491Code.GDb1Objects1.length = 0;
gdjs._491Code.GDb1Objects2.length = 0;

gdjs._491Code.eventsList0(runtimeScene);
gdjs._491Code.GDv1Objects1.length = 0;
gdjs._491Code.GDv1Objects2.length = 0;
gdjs._491Code.GDv22Objects1.length = 0;
gdjs._491Code.GDv22Objects2.length = 0;
gdjs._491Code.GDv3Objects1.length = 0;
gdjs._491Code.GDv3Objects2.length = 0;
gdjs._491Code.GDb1Objects1.length = 0;
gdjs._491Code.GDb1Objects2.length = 0;


return;

}

gdjs['_491Code'] = gdjs._491Code;
