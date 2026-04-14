// ==UserScript==
// @name        Discord 3rd party auth fix
// @namespace   Violentmonkey Scripts
// @match       https://discord.com/oauth2/authorize*
// @match       https://ptb.discord.com/oauth2/authorize*
// @match       https://canary.discord.com/oauth2/authorize*
// @grant       none
// @version     1.0
// @author      rovius
// @description This script removes the 'guilds.join' scope and the 'prompt=none' parameter to prevent you from unknowingly joining guilds when logging in with Discord.
// ==/UserScript==

(function() {
  'use strict';

  const url = new URL(window.location.href);
  const params = url.searchParams;
  let changed = false;

  // remove guilds.join scope
  let scope = params.get('scope');
  if (scope && scope.includes('guilds.join')) {
    let newScope = scope.replace('guilds.join', '').replace(/\s+/g, ' ').trim();
    params.set('scope', newScope);
    changed = true;
  }

  // remove prompt=none (= force user to confirm manually)
  if (params.get('prompt') === 'none') {
    params.delete('prompt');
    changed = true;
  }

  if (changed) {
    window.location.replace(url.toString());
  }
})();