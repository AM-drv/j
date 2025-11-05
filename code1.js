gdjs.vv2Code = {};
gdjs.vv2Code.localVariables = [];
gdjs.vv2Code.idToCallbackMap = new Map();
gdjs.vv2Code.GDv22Objects1= [];
gdjs.vv2Code.GDv22Objects2= [];


gdjs.vv2Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("v22"), gdjs.vv2Code.GDv22Objects1);
{for(var i = 0, len = gdjs.vv2Code.GDv22Objects1.length ;i < len;++i) {
    gdjs.vv2Code.GDv22Objects1[i].play();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("v22"), gdjs.vv2Code.GDv22Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.vv2Code.GDv22Objects1.length;i<l;++i) {
    if ( gdjs.vv2Code.GDv22Objects1[i].isEnded() ) {
        isConditionTrue_0 = true;
        gdjs.vv2Code.GDv22Objects1[k] = gdjs.vv2Code.GDv22Objects1[i];
        ++k;
    }
}
gdjs.vv2Code.GDv22Objects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "11", true);
}
}

}


};

gdjs.vv2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.vv2Code.GDv22Objects1.length = 0;
gdjs.vv2Code.GDv22Objects2.length = 0;

gdjs.vv2Code.eventsList0(runtimeScene);
gdjs.vv2Code.GDv22Objects1.length = 0;
gdjs.vv2Code.GDv22Objects2.length = 0;


return;

}

gdjs['vv2Code'] = gdjs.vv2Code;
