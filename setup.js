
// This script, with an other, will hack a server by launching the "ports openners" programs.
// When the script make you gain root access, it will send "prototype.js" and launch from the target server

/** @param {NS} ns */
export async function main(ns) {

  var target = ns.args[0] // When lauching this script you need to write the target server Ex : run setup.js n00dles


  // the script also calculate the avalable ram of the target server to launche prototype.exe on multiples threats
  function calcul_ram() {
    var ram = ns.getServerMaxRam(target)

    var threat = ram / 2.60


    return Math.round(threat)
  }


  // this part of the code is verry sluppy and spaggety but i will find out a better way to do that later 
  if (ns.fileExists("BruteSSH.exe", "home")) {
    await ns.brutessh(target)

    if (ns.fileExists("FTPCrack.exe", "home")) {
      await ns.ftpcrack(target)
    }

    if (ns.fileExists("relaySMTP.exe", "home")) {
      await ns.relaysmtp(target)
    }

    if (ns.fileExists("HTTPWorm.exe", "home")) {
      await ns.relaysmtp(target)
    }

    if (ns.fileExists("SQLInject.exe", "home")) {
      await ns.relaysmtp(target)
    }
  }

  ns.nuke(target)
  ns.scp("prototype.js", target) //send the prototype to the target
  ns.exec("prototype.js", target, calcul_ram()) //run prototype
}