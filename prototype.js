
/** @param {NS} ns */
export async function main(ns) {

  /**variables */

  var target = ns.getHostname()

  const MaxMoney = ns.getServerMaxMoney(target)
  const MinSec = ns.getServerMinSecurityLevel(target)


  /**starting hack */

  while (true) {

    await ns.hack(target)

    if (MaxMoney > ns.getServerMoneyAvailable(target)) {
      await ns.grow(target)
    }

    await ns.hack(target)

    if (MinSec < ns.getServerSecurityLevel(target)) {
      await ns.weaken(target)
    }

    await ns.hack(target)

  }
}