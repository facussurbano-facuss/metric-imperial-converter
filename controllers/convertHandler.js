function ConvertHandler() {
  this.validUnits = ['gal', 'l', 'mi', 'km', 'lbs', 'kg'];
  
  this.getNum = function(input) {
    const match = input.match(/^[^a-zA-Z]*/);
    const numString = match ? match[0] : '';

    if (numString === '') {
      return 1;
    }

    if ((numString.match(/\//g) || []).length > 1) {
      return 'invalid number';
    }

    if (numString.includes('/')) {
      const [numerator, denominator] = numString.split('/');
      const numeratorValue = Number(numerator);
      const denominatorValue = Number(denominator);

      if (Number.isNaN(numeratorValue) || Number.isNaN(denominatorValue)) {
        return 'invalid number';
      }

      return numeratorValue / denominatorValue;
    }

    const result = Number(numString);
    return Number.isNaN(result) ? 'invalid number' : result;
  };
  
  this.getUnit = function(input) {
    const match = input.match(/[a-zA-Z]+$/);
    if (!match) {
      return 'invalid unit';
    }

    const unit = match[0].toLowerCase();
    if (!this.validUnits.includes(unit)) {
      return 'invalid unit';
    }

    return unit === 'l' ? 'L' : unit;
  };
  
  this.getReturnUnit = function(initUnit) {
    const unitMap = {
      gal: 'L',
      L: 'gal',
      mi: 'km',
      km: 'mi',
      lbs: 'kg',
      kg: 'lbs'
    };

    return unitMap[initUnit];
  };

  this.spellOutUnit = function(unit) {
    const names = {
      gal: 'gallons',
      L: 'liters',
      mi: 'miles',
      km: 'kilometers',
      lbs: 'pounds',
      kg: 'kilograms'
    };

    return names[unit];
  };
  
  this.convert = function(initNum, initUnit) {
    const galToL = 3.78541;
    const lbsToKg = 0.453592;
    const miToKm = 1.60934;
    const conversions = {
      gal: initNum * galToL,
      L: initNum / galToL,
      mi: initNum * miToKm,
      km: initNum / miToKm,
      lbs: initNum * lbsToKg,
      kg: initNum / lbsToKg
    };

    return Number(conversions[initUnit].toFixed(5));
  };
  
  this.getString = function(initNum, initUnit, returnNum, returnUnit) {
    return `${initNum} ${this.spellOutUnit(initUnit)} converts to ${returnNum} ${this.spellOutUnit(returnUnit)}`;
  };
  
}

module.exports = ConvertHandler;
