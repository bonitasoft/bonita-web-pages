"use strict";

function initMessageListener() {

  // Only an http(s) URL, relative or absolute, may be navigated to: never a
  // javascript:, data: or any other scheme
  var isHttpUrl = function(targetUrl) {
    try {
      var url = new URL(targetUrl, window.location.href);
      return url.protocol === 'http:' || url.protocol === 'https:';
    } catch (e) {
      return false;
    }
  };

  var postMessageListener = function(event) {
    // Only windows of this origin (such as the Bonita pages and forms hosted in
    // the layout iframe) may drive the layout: ignore any other origin
    if (event.origin !== window.location.origin) {
      return;
    }
    var eventData = event.data || null;
    if (eventData) {
      try {
        var jsonEventData = JSON.parse(eventData);
        //Handle the message here (default behavior is to redirect to the target URL on success)
        if (jsonEventData.message === 'success') {
            //avoid redirecting to the portal when we are in an app
            if (jsonEventData.action === 'Start process' || jsonEventData.action === 'Submit task') {
                window.location.reload();
            } else if (jsonEventData.targetUrlOnSuccess && jsonEventData.targetUrlOnSuccess != "/bonita"
                       && isHttpUrl(jsonEventData.targetUrlOnSuccess)) {
                window.location.assign(jsonEventData.targetUrlOnSuccess);
            }
        }else if(jsonEventData.message === 'replaceState') {
            const search = jsonEventData.search;
            const url = new URL(window.location);
            for(const [name, value] of Object.entries(search)){
                if(value){
                   url.searchParams.set(name, value);
                }else{
                   url.searchParams.delete(name);
                }
            }
            window.history.replaceState({}, '', url);
        }
      } catch (e) {
        //The message is not json, so not for us 
      }
    }
  };

  // Listen to message from child window
  if (window.addEventListener) {
    window.addEventListener('message', postMessageListener, false);
  } else if (window.attachEvent) {
    //For IE
    window.attachEvent('onmessage', postMessageListener, false);
  }
};

initMessageListener();

window.addEventListener('load', function() {
    var link = document.querySelector("link[rel*='icon']") || document.createElement('link');
    link.rel = 'icon';
    link.href = '../theme/icons/default/favicon.ico';
    document.getElementsByTagName('head')[0].appendChild(link);
})
