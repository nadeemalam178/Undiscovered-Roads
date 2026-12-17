export function calculateTripEstimate({ direction, days, travelers, addonCosts }) {
  if (!['inbound', 'outbound'].includes(direction)) {
    throw new RangeError('Journey direction must be inbound or outbound.');
  }
  if (!Number.isInteger(days) || days < 1 || !Number.isInteger(travelers) || travelers < 1) {
    throw new RangeError('Trip days and traveler count must be positive whole numbers.');
  }
  if (!Array.isArray(addonCosts)) {
    throw new RangeError('Add-on costs must be provided as a list.');
  }

  const basePerPersonPerDay = direction === 'inbound' ? 3400 : 5200;
  const addonPerPerson = addonCosts.reduce((total, cost) => {
    if (!Number.isFinite(cost) || cost < 0) {
      throw new RangeError('Add-on costs must be non-negative numbers.');
    }
    return total + cost;
  }, 0);
  const baseTotal = basePerPersonPerDay * days * travelers;
  const addonsTotal = addonPerPerson * travelers;

  return {
    baseTotal,
    addonsTotal,
    perPerson: basePerPersonPerDay * days + addonPerPerson,
    total: baseTotal + addonsTotal,
  };
}
