import {
  ChangeDetectorRef,
  Inject,
  InjectionToken,
  NgModule,
  Optional,
  Pipe,
  setClassMetadata,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdefinePipe,
  ɵɵdirectiveInject
} from "./chunk-EAAUV2ZZ.js";
import {
  Subject,
  __objRest,
  __spreadProps,
  __spreadValues,
  interval,
  takeUntil
} from "./chunk-ZNCRG6OU.js";

// node_modules/angular-ecmascript-intl/fesm2022/angular-ecmascript-intl.mjs
var INTL_COUNTRY_PIPE_DEFAULT_OPTIONS = new InjectionToken("IntlCountryPipeDefaultOptions");
var INTL_LOCALES = new InjectionToken("IntlLocales");
var IntlCountryPipe = class _IntlCountryPipe {
  constructor(locale, defaultOptions) {
    this.locale = locale;
    this.defaultOptions = defaultOptions;
  }
  transform(value, options) {
    if (!value) {
      return null;
    }
    const _a = options ?? {}, {
      locale
    } = _a, intlOptions = __objRest(_a, [
      "locale"
    ]);
    try {
      return new Intl.DisplayNames(locale ?? this.locale ?? void 0, __spreadProps(__spreadValues(__spreadValues({}, this.defaultOptions), intlOptions), {
        type: "region"
      })).of(value) ?? null;
    } catch (e) {
      console.error("Error while transforming the country", e);
      return null;
    }
  }
  static {
    this.ɵfac = function IntlCountryPipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _IntlCountryPipe)(ɵɵdirectiveInject(INTL_LOCALES, 24), ɵɵdirectiveInject(INTL_COUNTRY_PIPE_DEFAULT_OPTIONS, 24));
    };
  }
  static {
    this.ɵpipe = ɵɵdefinePipe({
      name: "intlCountry",
      type: _IntlCountryPipe,
      pure: true
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IntlCountryPipe, [{
    type: Pipe,
    args: [{
      name: "intlCountry",
      standalone: true
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [INTL_LOCALES]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [INTL_COUNTRY_PIPE_DEFAULT_OPTIONS]
    }]
  }], null);
})();
var INTL_CURRENCY_PIPE_DEFAULT_OPTIONS = new InjectionToken("IntlCurrencyPipeDefaultOptions");
var getNumericValue = (value) => {
  if (typeof value === "number") {
    return value;
  }
  if (isNaN(Number(value) - parseFloat(value))) {
    throw new Error(`${value} is not a number!`);
  }
  return Number(value);
};
var IntlCurrencyPipe = class _IntlCurrencyPipe {
  constructor(locale, defaultOptions) {
    this.locale = locale;
    this.defaultOptions = defaultOptions;
  }
  transform(value, currency, options) {
    if (typeof value !== "number" && !value) {
      return null;
    }
    const numericValue = getNumericValue(value);
    const _a = options ?? {}, {
      locale
    } = _a, intlOptions = __objRest(_a, [
      "locale"
    ]);
    try {
      return new Intl.NumberFormat(locale ?? this.locale ?? void 0, __spreadProps(__spreadValues(__spreadValues({}, this.defaultOptions), intlOptions), {
        currency,
        style: "currency"
      })).format(numericValue);
    } catch (e) {
      console.error("Error while transforming the currency", e);
      return null;
    }
  }
  static {
    this.ɵfac = function IntlCurrencyPipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _IntlCurrencyPipe)(ɵɵdirectiveInject(INTL_LOCALES, 24), ɵɵdirectiveInject(INTL_CURRENCY_PIPE_DEFAULT_OPTIONS, 24));
    };
  }
  static {
    this.ɵpipe = ɵɵdefinePipe({
      name: "intlCurrency",
      type: _IntlCurrencyPipe,
      pure: true
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IntlCurrencyPipe, [{
    type: Pipe,
    args: [{
      name: "intlCurrency",
      standalone: true
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [INTL_LOCALES]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [INTL_CURRENCY_PIPE_DEFAULT_OPTIONS]
    }]
  }], null);
})();
var INTL_DATE_PIPE_DEFAULT_OPTIONS = new InjectionToken("IntlDatePipeDefaultOptions");
var IntlDatePipe = class _IntlDatePipe {
  constructor(locale, defaultOptions) {
    this.locale = locale;
    this.defaultOptions = defaultOptions;
  }
  transform(value, options) {
    if (typeof value !== "number" && !value) {
      return null;
    }
    const date = new Date(value);
    if (isNaN(date.getTime())) {
      return null;
    }
    const _a = options ?? {}, {
      locale
    } = _a, intlOptions = __objRest(_a, [
      "locale"
    ]);
    try {
      return new Intl.DateTimeFormat(locale ?? this.locale ?? void 0, __spreadValues(__spreadValues({}, this.defaultOptions), intlOptions)).format(date);
    } catch (e) {
      console.error("Error while transforming the date", e);
      return null;
    }
  }
  static {
    this.ɵfac = function IntlDatePipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _IntlDatePipe)(ɵɵdirectiveInject(INTL_LOCALES, 24), ɵɵdirectiveInject(INTL_DATE_PIPE_DEFAULT_OPTIONS, 24));
    };
  }
  static {
    this.ɵpipe = ɵɵdefinePipe({
      name: "intlDate",
      type: _IntlDatePipe,
      pure: true
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IntlDatePipe, [{
    type: Pipe,
    args: [{
      name: "intlDate",
      standalone: true
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [INTL_LOCALES]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [INTL_DATE_PIPE_DEFAULT_OPTIONS]
    }]
  }], null);
})();
var INTL_DECIMAL_PIPE_DEFAULT_OPTIONS = new InjectionToken("IntlDecimalPipeDefaultOptions");
var IntlDecimalPipe = class _IntlDecimalPipe {
  constructor(locale, defaultOptions) {
    this.locale = locale;
    this.defaultOptions = defaultOptions;
  }
  transform(value, options) {
    if (typeof value !== "number" && !value) {
      return null;
    }
    const numericValue = getNumericValue(value);
    const _a = options ?? {}, {
      locale
    } = _a, intlOptions = __objRest(_a, [
      "locale"
    ]);
    try {
      return new Intl.NumberFormat(locale ?? this.locale ?? void 0, __spreadProps(__spreadValues(__spreadValues({}, this.defaultOptions), intlOptions), {
        style: "decimal"
      })).format(numericValue);
    } catch (e) {
      console.error("Error while transforming the decimal number", e);
      return null;
    }
  }
  static {
    this.ɵfac = function IntlDecimalPipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _IntlDecimalPipe)(ɵɵdirectiveInject(INTL_LOCALES, 24), ɵɵdirectiveInject(INTL_DECIMAL_PIPE_DEFAULT_OPTIONS, 24));
    };
  }
  static {
    this.ɵpipe = ɵɵdefinePipe({
      name: "intlDecimal",
      type: _IntlDecimalPipe,
      pure: true
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IntlDecimalPipe, [{
    type: Pipe,
    args: [{
      name: "intlDecimal",
      standalone: true
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [INTL_LOCALES]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [INTL_DECIMAL_PIPE_DEFAULT_OPTIONS]
    }]
  }], null);
})();
var INTL_LANGUAGE_PIPE_DEFAULT_OPTIONS = new InjectionToken("IntlLanguagePipeDefaultOptions");
var IntlLanguagePipe = class _IntlLanguagePipe {
  constructor(locale, defaultOptions) {
    this.locale = locale;
    this.defaultOptions = defaultOptions;
  }
  transform(value, options) {
    if (!value) {
      return null;
    }
    const _a = options ?? {}, {
      locale
    } = _a, intlOptions = __objRest(_a, [
      "locale"
    ]);
    try {
      return new Intl.DisplayNames(locale ?? this.locale ?? void 0, __spreadProps(__spreadValues(__spreadValues({}, this.defaultOptions), intlOptions), {
        type: "language"
      })).of(value) ?? null;
    } catch (e) {
      console.error("Error while transforming the language", e);
      return null;
    }
  }
  static {
    this.ɵfac = function IntlLanguagePipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _IntlLanguagePipe)(ɵɵdirectiveInject(INTL_LOCALES, 24), ɵɵdirectiveInject(INTL_LANGUAGE_PIPE_DEFAULT_OPTIONS, 24));
    };
  }
  static {
    this.ɵpipe = ɵɵdefinePipe({
      name: "intlLanguage",
      type: _IntlLanguagePipe,
      pure: true
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IntlLanguagePipe, [{
    type: Pipe,
    args: [{
      name: "intlLanguage",
      standalone: true
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [INTL_LOCALES]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [INTL_LANGUAGE_PIPE_DEFAULT_OPTIONS]
    }]
  }], null);
})();
var INTL_LIST_PIPE_DEFAULT_OPTIONS = new InjectionToken("IntlListPipeDefaultOptions");
var IntlListPipe = class _IntlListPipe {
  constructor(locale, defaultOptions) {
    this.locale = locale;
    this.defaultOptions = defaultOptions;
  }
  transform(value, options) {
    if (!value) {
      return null;
    }
    const _a = options ?? {}, {
      locale
    } = _a, intlOptions = __objRest(_a, [
      "locale"
    ]);
    try {
      return new Intl.ListFormat(locale ?? this.locale ?? void 0, __spreadValues(__spreadValues({}, this.defaultOptions), intlOptions)).format(value);
    } catch (e) {
      console.error("Error while transforming the list", e);
      return null;
    }
  }
  static {
    this.ɵfac = function IntlListPipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _IntlListPipe)(ɵɵdirectiveInject(INTL_LOCALES, 24), ɵɵdirectiveInject(INTL_LIST_PIPE_DEFAULT_OPTIONS, 24));
    };
  }
  static {
    this.ɵpipe = ɵɵdefinePipe({
      name: "intlList",
      type: _IntlListPipe,
      pure: true
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IntlListPipe, [{
    type: Pipe,
    args: [{
      name: "intlList",
      standalone: true
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [INTL_LOCALES]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [INTL_LIST_PIPE_DEFAULT_OPTIONS]
    }]
  }], null);
})();
var INTL_PERCENT_PIPE_DEFAULT_OPTIONS = new InjectionToken("IntlPercentPipeDefaultOptions");
var IntlPercentPipe = class _IntlPercentPipe {
  constructor(locale, defaultOptions) {
    this.locale = locale;
    this.defaultOptions = defaultOptions;
  }
  transform(value, options) {
    if (typeof value !== "number" && !value) {
      return null;
    }
    const numericValue = getNumericValue(value);
    const _a = options ?? {}, {
      locale
    } = _a, intlOptions = __objRest(_a, [
      "locale"
    ]);
    try {
      return new Intl.NumberFormat(locale ?? this.locale ?? void 0, __spreadProps(__spreadValues(__spreadValues({}, this.defaultOptions), intlOptions), {
        style: "percent"
      })).format(numericValue);
    } catch (e) {
      console.error("Error while transforming the percent value", e);
      return null;
    }
  }
  static {
    this.ɵfac = function IntlPercentPipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _IntlPercentPipe)(ɵɵdirectiveInject(INTL_LOCALES, 24), ɵɵdirectiveInject(INTL_PERCENT_PIPE_DEFAULT_OPTIONS, 24));
    };
  }
  static {
    this.ɵpipe = ɵɵdefinePipe({
      name: "intlPercent",
      type: _IntlPercentPipe,
      pure: true
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IntlPercentPipe, [{
    type: Pipe,
    args: [{
      name: "intlPercent",
      standalone: true
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [INTL_LOCALES]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [INTL_PERCENT_PIPE_DEFAULT_OPTIONS]
    }]
  }], null);
})();
var INTL_RELATIVE_TIME_PIPE_DEFAULT_OPTIONS = new InjectionToken("IntlRelativeTimePipeDefaultOptions");
var Time;
(function(Time2) {
  Time2[Time2["oneSecond"] = 1e3] = "oneSecond";
  Time2[Time2["oneMinute"] = 6e4] = "oneMinute";
  Time2[Time2["oneHour"] = 36e5] = "oneHour";
  Time2[Time2["oneDay"] = 864e5] = "oneDay";
  Time2[Time2["oneWeek"] = 6048e5] = "oneWeek";
  Time2[Time2["oneMonth"] = 2592e6] = "oneMonth";
  Time2[Time2["oneYear"] = 31536e6] = "oneYear";
})(Time || (Time = {}));
var IntlRelativeTimePipe = class _IntlRelativeTimePipe {
  #destroy$;
  constructor(locales, defaultOptions, cdr) {
    this.locales = locales;
    this.defaultOptions = defaultOptions;
    this.cdr = cdr;
  }
  transform(value, options) {
    if (typeof value !== "number" && !value) {
      return null;
    }
    const time = new Date(value).getTime();
    if (isNaN(time)) {
      throw new Error(`${value.toString()} is not a valid date`);
    }
    this.#destroy();
    this.#destroy$ = new Subject();
    interval(Time.oneMinute).pipe(takeUntil(this.#destroy$)).subscribe(() => this.cdr?.markForCheck());
    const relativeTimeFormat = new Intl.RelativeTimeFormat(options?.locale ?? this.locales ?? void 0, __spreadValues(__spreadValues({}, this.defaultOptions), options));
    const currentTime = (/* @__PURE__ */ new Date()).getTime();
    const factor = time < currentTime ? -1 : 1;
    const diff = Math.abs(time - currentTime);
    if (diff > Time.oneYear) {
      return relativeTimeFormat.format(factor * Math.floor(diff / Time.oneYear), "year");
    } else if (diff > Time.oneMonth) {
      return relativeTimeFormat.format(factor * Math.floor(diff / Time.oneMonth), "month");
    } else if (diff > Time.oneWeek) {
      return relativeTimeFormat.format(factor * Math.floor(diff / Time.oneWeek), "week");
    } else if (diff > Time.oneDay) {
      return relativeTimeFormat.format(factor * Math.floor(diff / Time.oneDay), "day");
    } else if (diff > Time.oneHour) {
      return relativeTimeFormat.format(factor * Math.floor(diff / Time.oneHour), "hour");
    } else if (diff > Time.oneMinute) {
      return relativeTimeFormat.format(factor * Math.floor(diff / Time.oneMinute), "minute");
    } else {
      return relativeTimeFormat.format(0, "minute");
    }
  }
  ngOnDestroy() {
    this.#destroy();
  }
  #destroy() {
    this.#destroy$?.next();
    this.#destroy$?.complete();
  }
  static {
    this.ɵfac = function IntlRelativeTimePipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _IntlRelativeTimePipe)(ɵɵdirectiveInject(INTL_LOCALES, 24), ɵɵdirectiveInject(INTL_RELATIVE_TIME_PIPE_DEFAULT_OPTIONS, 24), ɵɵdirectiveInject(ChangeDetectorRef, 24));
    };
  }
  static {
    this.ɵpipe = ɵɵdefinePipe({
      name: "intlRelativeTime",
      type: _IntlRelativeTimePipe,
      pure: false
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IntlRelativeTimePipe, [{
    type: Pipe,
    args: [{
      name: "intlRelativeTime",
      standalone: true,
      pure: false
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [INTL_LOCALES]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [INTL_RELATIVE_TIME_PIPE_DEFAULT_OPTIONS]
    }]
  }, {
    type: ChangeDetectorRef,
    decorators: [{
      type: Optional
    }]
  }], null);
})();
var INTL_UNIT_PIPE_DEFAULT_OPTIONS = new InjectionToken("IntlUnitPipeDefaultOptions");
var IntlUnitPipe = class _IntlUnitPipe {
  constructor(locale, defaultOptions) {
    this.locale = locale;
    this.defaultOptions = defaultOptions;
  }
  transform(value, unit, options) {
    if (typeof value !== "number" && !value) {
      return null;
    }
    const numericValue = getNumericValue(value);
    const _a = options ?? {}, {
      locale
    } = _a, intlOptions = __objRest(_a, [
      "locale"
    ]);
    try {
      return new Intl.NumberFormat(locale ?? this.locale ?? void 0, __spreadProps(__spreadValues(__spreadValues({}, this.defaultOptions), intlOptions), {
        unit,
        style: "unit"
      })).format(numericValue);
    } catch (e) {
      console.error("Error while transforming the unit value", e);
      return null;
    }
  }
  static {
    this.ɵfac = function IntlUnitPipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _IntlUnitPipe)(ɵɵdirectiveInject(INTL_LOCALES, 24), ɵɵdirectiveInject(INTL_UNIT_PIPE_DEFAULT_OPTIONS, 24));
    };
  }
  static {
    this.ɵpipe = ɵɵdefinePipe({
      name: "intlUnit",
      type: _IntlUnitPipe,
      pure: true
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IntlUnitPipe, [{
    type: Pipe,
    args: [{
      name: "intlUnit",
      standalone: true
    }]
  }], () => [{
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [INTL_LOCALES]
    }]
  }, {
    type: void 0,
    decorators: [{
      type: Optional
    }, {
      type: Inject,
      args: [INTL_UNIT_PIPE_DEFAULT_OPTIONS]
    }]
  }], null);
})();
var IntlModule = class _IntlModule {
  static {
    this.ɵfac = function IntlModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _IntlModule)();
    };
  }
  static {
    this.ɵmod = ɵɵdefineNgModule({
      type: _IntlModule,
      imports: [IntlDatePipe, IntlLanguagePipe, IntlDecimalPipe, IntlPercentPipe, IntlCurrencyPipe, IntlCountryPipe, IntlUnitPipe, IntlListPipe, IntlRelativeTimePipe],
      exports: [IntlDatePipe, IntlLanguagePipe, IntlDecimalPipe, IntlPercentPipe, IntlCurrencyPipe, IntlCountryPipe, IntlUnitPipe, IntlListPipe, IntlRelativeTimePipe]
    });
  }
  static {
    this.ɵinj = ɵɵdefineInjector({});
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IntlModule, [{
    type: NgModule,
    args: [{
      imports: [IntlDatePipe, IntlLanguagePipe, IntlDecimalPipe, IntlPercentPipe, IntlCurrencyPipe, IntlCountryPipe, IntlUnitPipe, IntlListPipe, IntlRelativeTimePipe],
      exports: [IntlDatePipe, IntlLanguagePipe, IntlDecimalPipe, IntlPercentPipe, IntlCurrencyPipe, IntlCountryPipe, IntlUnitPipe, IntlListPipe, IntlRelativeTimePipe]
    }]
  }], null, null);
})();
export {
  INTL_COUNTRY_PIPE_DEFAULT_OPTIONS,
  INTL_CURRENCY_PIPE_DEFAULT_OPTIONS,
  INTL_DATE_PIPE_DEFAULT_OPTIONS,
  INTL_DECIMAL_PIPE_DEFAULT_OPTIONS,
  INTL_LANGUAGE_PIPE_DEFAULT_OPTIONS,
  INTL_LIST_PIPE_DEFAULT_OPTIONS,
  INTL_LOCALES,
  INTL_PERCENT_PIPE_DEFAULT_OPTIONS,
  INTL_RELATIVE_TIME_PIPE_DEFAULT_OPTIONS,
  INTL_UNIT_PIPE_DEFAULT_OPTIONS,
  IntlCountryPipe,
  IntlCurrencyPipe,
  IntlDatePipe,
  IntlDecimalPipe,
  IntlLanguagePipe,
  IntlListPipe,
  IntlModule,
  IntlPercentPipe,
  IntlRelativeTimePipe,
  IntlUnitPipe
};
//# sourceMappingURL=angular-ecmascript-intl.js.map
