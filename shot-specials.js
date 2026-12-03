/* GBW auto-extracted from hash-verified bundle ui-C5qEioCu.js (dfc5227e…).
   Descriptive parameters, NOT gameplay commands. Regenerate with gen-gbw-data.js after game updates. */
globalThis.GBWShotSpecials=Object.freeze({
 "revision": "REA-bundle-2026-10-14",
 "guidedSplitSh": {
  "visibleStartOffsetPx": 6.215,
  "authoredPathNodeMs": 25,
  "outboundSpeedPxPerSecond": 250,
  "outboundDecelerationPxPerSecond2": 250,
  "preLockTargetBiasPxPerSecond2": 20,
  "lockAfterMs": 1000,
  "lockSpeedPxPerSecond": 370,
  "lockTurnFraction": 0.6425,
  "lockAntipodalExponent": 5.15,
  "speedAccelerationPxPerSecond2": 260,
  "steeringResponsePerSecond": 2.85
 },
 "mobiles": {
  "armor": {
   "movementTicks": 45,
   "gravity": 392,
   "flightModel": "native-ballistic",
   "launchSpeedMult": 1,
   "timeDelayPerSecond": 12,
   "baseDelay": 720,
   "mobility": 100,
   "firingSide": null,
   "body": {
    "width": 28,
    "height": 24,
    "bottomOffset": 0
   },
   "shots": {
    "shot1": {
     "shotType": "Explosion",
     "baseDamage": 230,
     "delay": 775,
     "angleRange": [
      10,
      55
     ],
     "trueAngle": [
      15,
      50
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 45,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 20.317,
      "y": -26
     },
     "aimOffset": {
      "angleDeg": 52,
      "length": 33
     },
     "nativeImpact": {
      "size": 72,
      "horizontalScale": 144
     }
    },
    "shot2": {
     "shotType": "Explosion",
     "baseDamage": 230,
     "delay": 980,
     "angleRange": [
      15,
      55
     ],
     "trueAngle": [
      20,
      50
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 40,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 20.317,
      "y": -26
     },
     "aimOffset": {
      "angleDeg": 52,
      "length": 33
     },
     "nativeImpact": {
      "size": 56,
      "horizontalScale": 134
     },
     "doubleImpact": true
    },
    "ss": {
     "shotType": "Explosion",
     "baseDamage": 370,
     "delay": 1475,
     "angleRange": [
      10,
      55
     ],
     "trueAngle": [
      10,
      55
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 55,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 20.317,
      "y": -26
     },
     "aimOffset": {
      "angleDeg": 52,
      "length": 33
     },
     "nativeImpact": {
      "size": 70,
      "horizontalScale": 134
     },
     "transform": {
      "afterMs": 1750,
      "durationMs": 550,
      "pausesFlight": true,
      "thrust": 0
     }
    }
   }
  },
  "mage": {
   "movementTicks": 78,
   "gravity": 360,
   "flightModel": "native-ballistic",
   "launchSpeedMult": 0.9782608695652174,
   "timeDelayPerSecond": 13,
   "baseDelay": 750,
   "mobility": 120,
   "firingSide": null,
   "body": {
    "width": 28,
    "height": 24,
    "bottomOffset": 3
   },
   "shots": {
    "shot1": {
     "shotType": "Laser",
     "baseDamage": 205,
     "delay": 700,
     "angleRange": [
      15,
      50
     ],
     "trueAngle": [
      15,
      50
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 40,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": 1000,
     "muzzle": {
      "x": 26.473,
      "y": -42.412
     },
     "aimOffset": {
      "angleDeg": 58,
      "length": 50
     },
     "nativeImpact": {
      "size": 52,
      "horizontalScale": 170
     }
    },
    "shot2": {
     "shotType": "Laser",
     "baseDamage": 170,
     "delay": 830,
     "angleRange": [
      15,
      50
     ],
     "trueAngle": [
      15,
      50
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 34,
     "projectileCount": 2,
     "fuseMs": null,
     "nextVolleyStartMs": 1000,
     "muzzle": {
      "x": 26.473,
      "y": -42.412
     },
     "aimOffset": {
      "angleDeg": 58,
      "length": 50
     },
     "nativeImpact": {
      "size": 50,
      "horizontalScale": 180
     },
     "volleyPlan": [
      {
       "delayMs": 0,
       "worldAngleOff": null,
       "speedOff": null,
       "weavePhase": null,
       "currentWaveId": 1
      },
      {
       "delayMs": 0,
       "worldAngleOff": null,
       "speedOff": null,
       "weavePhase": null,
       "currentWaveId": 2
      }
     ],
     "weave": {
      "profile": "retained-current-wave",
      "radius": null,
      "hz": null
     }
    },
    "ss": {
     "shotType": "Laser",
     "baseDamage": 380,
     "delay": 1225,
     "angleRange": [
      15,
      50
     ],
     "trueAngle": [
      15,
      50
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 70,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 26.473,
      "y": -42.412
     },
     "aimOffset": {
      "angleDeg": 58,
      "length": 50
     },
     "nativeImpact": {
      "size": 72,
      "horizontalScale": 130
     },
     "shieldStrip": true,
     "disablesShieldRegen": true
    }
   }
  },
  "nak": {
   "movementTicks": 55,
   "gravity": 392,
   "flightModel": "native-ballistic",
   "launchSpeedMult": 0.8913043478260869,
   "timeDelayPerSecond": 12,
   "baseDelay": 710,
   "mobility": 90,
   "firingSide": "rear",
   "body": {
    "width": 28,
    "height": 24,
    "bottomOffset": 0
   },
   "shots": {
    "shot1": {
     "shotType": "Physical",
     "baseDamage": 231,
     "delay": 760,
     "angleRange": [
      5,
      55
     ],
     "trueAngle": [
      10,
      50
     ],
     "secondaryTrueAngle": [
      180,
      180
     ],
     "projectileWeight": 1.2,
     "blastRadius": 38,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": -25.711504,
      "y": -30.641778
     },
     "aimOffset": {
      "angleDeg": 130,
      "length": 40
     },
     "nativeImpact": {
      "size": 60,
      "horizontalScale": 144
     }
    },
    "shot2": {
     "shotType": "Physical",
     "baseDamage": 410,
     "delay": 940,
     "angleRange": [
      5,
      55
     ],
     "trueAngle": [
      10,
      50
     ],
     "secondaryTrueAngle": [
      180,
      180
     ],
     "projectileWeight": 1.2,
     "blastRadius": 42,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": -25.711504,
      "y": -30.641778
     },
     "aimOffset": {
      "angleDeg": 130,
      "length": 40
     },
     "nativeImpact": {
      "size": 85,
      "horizontalScale": 114
     },
     "digs": {
      "maxMs": 8000,
      "accelerationY": -1440
     }
    },
    "ss": {
     "shotType": "Physical",
     "baseDamage": 490,
     "delay": 1210,
     "angleRange": [
      5,
      55
     ],
     "trueAngle": [
      5,
      55
     ],
     "secondaryTrueAngle": [
      180,
      180
     ],
     "projectileWeight": 1.2,
     "blastRadius": 45,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": -25.711504,
      "y": -30.641778
     },
     "aimOffset": {
      "angleDeg": 130,
      "length": 40
     },
     "nativeImpact": {
      "size": 76,
      "horizontalScale": 160
     },
     "ghost": true,
     "nativeAreaContact": true
    }
   }
  },
  "trico": {
   "movementTicks": 50,
   "gravity": 392,
   "flightModel": "native-ballistic",
   "launchSpeedMult": 0.9347826086956522,
   "timeDelayPerSecond": 11,
   "baseDelay": 740,
   "mobility": 105,
   "firingSide": null,
   "body": {
    "width": 28,
    "height": 24,
    "bottomOffset": 0
   },
   "shots": {
    "shot1": {
     "shotType": "Explosion",
     "baseDamage": 190,
     "delay": 745,
     "angleRange": [
      10,
      50
     ],
     "trueAngle": [
      15,
      45
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 42,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 26.495963,
      "y": -42.402405
     },
     "aimOffset": {
      "angleDeg": 58,
      "length": 50
     },
     "nativeImpact": {
      "size": 60,
      "horizontalScale": 144
     }
    },
    "shot2": {
     "shotType": "Explosion",
     "baseDamage": 160,
     "delay": 890,
     "angleRange": [
      10,
      50
     ],
     "trueAngle": [
      15,
      45
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 30,
     "projectileCount": 3,
     "fuseMs": null,
     "nextVolleyStartMs": 1000,
     "muzzle": {
      "x": 26.495963,
      "y": -42.402405
     },
     "aimOffset": {
      "angleDeg": 58,
      "length": 50
     },
     "nativeImpact": {
      "size": 47,
      "horizontalScale": 134
     },
     "volleyPlan": [
      {
       "delayMs": 0,
       "worldAngleOff": null,
       "speedOff": null,
       "weavePhase": null,
       "currentWaveId": null
      }
     ],
     "weave": {
      "profile": null,
      "radius": 45,
      "hz": -0.4166666666666667
     }
    },
    "ss": {
     "shotType": "Explosion",
     "baseDamage": 285,
     "delay": 1360,
     "angleRange": [
      15,
      45
     ],
     "trueAngle": [
      15,
      45
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 46,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 26.495963,
      "y": -42.402405
     },
     "aimOffset": {
      "angleDeg": 58,
      "length": 50
     },
     "nativeImpact": {
      "size": 160,
      "horizontalScale": 130
     },
     "burst": {
      "kind": "staged-radial",
      "count": 8
     }
    }
   }
  },
  "bigfoot": {
   "movementTicks": 95,
   "gravity": 392,
   "flightModel": "native-ballistic",
   "launchSpeedMult": 0.9130434782608695,
   "timeDelayPerSecond": 12,
   "baseDelay": 720,
   "mobility": 130,
   "firingSide": null,
   "body": {
    "width": 28,
    "height": 24,
    "bottomOffset": 2
   },
   "shots": {
    "shot1": {
     "shotType": "Explosion",
     "baseDamage": 79,
     "delay": 800,
     "angleRange": [
      8,
      50
     ],
     "trueAngle": [
      13,
      45
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 26,
     "projectileCount": 4,
     "fuseMs": null,
     "nextVolleyStartMs": 1000,
     "muzzle": {
      "x": 26.495963,
      "y": -42.402405
     },
     "aimOffset": {
      "angleDeg": 58,
      "length": 50
     },
     "nativeImpact": {
      "size": 66,
      "horizontalScale": 134
     },
     "volleyPlan": [
      {
       "delayMs": 0,
       "worldAngleOff": -2,
       "speedOff": -5,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 200,
       "worldAngleOff": 2,
       "speedOff": 5,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 400,
       "worldAngleOff": -4,
       "speedOff": -15,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 600,
       "worldAngleOff": 4,
       "speedOff": 15,
       "weavePhase": null,
       "currentWaveId": null
      }
     ]
    },
    "shot2": {
     "shotType": "Explosion",
     "baseDamage": 66,
     "delay": 920,
     "angleRange": [
      8,
      50
     ],
     "trueAngle": [
      13,
      45
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 24,
     "projectileCount": 6,
     "fuseMs": null,
     "nextVolleyStartMs": 1000,
     "muzzle": {
      "x": 26.495963,
      "y": -42.402405
     },
     "aimOffset": {
      "angleDeg": 58,
      "length": 50
     },
     "nativeImpact": {
      "size": 48,
      "horizontalScale": 124
     },
     "volleyPlan": [
      {
       "delayMs": 0,
       "worldAngleOff": 5,
       "speedOff": 15,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 0,
       "worldAngleOff": null,
       "speedOff": null,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 0,
       "worldAngleOff": -5,
       "speedOff": -15,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 200,
       "worldAngleOff": 5,
       "speedOff": 15,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 200,
       "worldAngleOff": null,
       "speedOff": null,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 200,
       "worldAngleOff": -5,
       "speedOff": -15,
       "weavePhase": null,
       "currentWaveId": null
      }
     ]
    },
    "ss": {
     "shotType": "Explosion",
     "baseDamage": 90,
     "delay": 1360,
     "angleRange": [
      8,
      50
     ],
     "trueAngle": [
      8,
      50
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 26,
     "projectileCount": 8,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 26.495963,
      "y": -42.402405
     },
     "aimOffset": {
      "angleDeg": 58,
      "length": 50
     },
     "nativeImpact": {
      "size": 70,
      "horizontalScale": 126
     },
     "volleyPlan": [
      {
       "delayMs": 0,
       "worldAngleOff": -2,
       "speedOff": -5,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 100,
       "worldAngleOff": 2,
       "speedOff": 5,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 200,
       "worldAngleOff": -4,
       "speedOff": -15,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 300,
       "worldAngleOff": 4,
       "speedOff": 15,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 400,
       "worldAngleOff": -1,
       "speedOff": -5,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 500,
       "worldAngleOff": 1,
       "speedOff": 5,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 600,
       "worldAngleOff": -3,
       "speedOff": -15,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 700,
       "worldAngleOff": 3,
       "speedOff": 15,
       "weavePhase": null,
       "currentWaveId": null
      }
     ]
    }
   }
  },
  "boomer": {
   "movementTicks": 55,
   "gravity": 392,
   "flightModel": "native-ballistic",
   "launchSpeedMult": 0.7608695652173914,
   "timeDelayPerSecond": 11,
   "baseDelay": 680,
   "mobility": 140,
   "firingSide": null,
   "body": {
    "width": 28,
    "height": 24,
    "bottomOffset": 0
   },
   "shots": {
    "shot1": {
     "shotType": "Physical",
     "baseDamage": 215,
     "delay": 740,
     "angleRange": [
      10,
      90
     ],
     "trueAngle": [
      35,
      65
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.5,
     "blastRadius": 40,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 10.2606042998,
      "y": -28.1907786236
     },
     "aimOffset": {
      "angleDeg": 70,
      "length": 30
     },
     "nativeImpact": {
      "size": 50,
      "horizontalScale": 124
     },
     "curve": {
      "kind": "boomer-perpendicular"
     }
    },
    "shot2": {
     "shotType": "Physical",
     "baseDamage": 120,
     "delay": 880,
     "angleRange": [
      10,
      90
     ],
     "trueAngle": [
      35,
      65
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.5,
     "blastRadius": 28,
     "projectileCount": 4,
     "fuseMs": null,
     "nextVolleyStartMs": 1000,
     "muzzle": {
      "x": 10.2606042998,
      "y": -28.1907786236
     },
     "aimOffset": {
      "angleDeg": 70,
      "length": 30
     },
     "nativeImpact": {
      "size": 40,
      "horizontalScale": 114
     },
     "volleyPlan": [
      {
       "delayMs": 0,
       "worldAngleOff": null,
       "speedOff": null,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 100,
       "worldAngleOff": null,
       "speedOff": null,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 200,
       "worldAngleOff": null,
       "speedOff": null,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 300,
       "worldAngleOff": null,
       "speedOff": null,
       "weavePhase": null,
       "currentWaveId": null
      }
     ],
     "curve": {
      "kind": "boomer-perpendicular"
     }
    },
    "ss": {
     "shotType": "Physical",
     "baseDamage": 380,
     "delay": 1280,
     "angleRange": [
      10,
      90
     ],
     "trueAngle": [
      35,
      65
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.5,
     "blastRadius": 48,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 10.2606042998,
      "y": -28.1907786236
     },
     "aimOffset": {
      "angleDeg": 70,
      "length": 30
     },
     "nativeImpact": {
      "size": 61,
      "horizontalScale": 120
     },
     "transform": {
      "afterMs": 1540,
      "durationMs": 500,
      "pausesFlight": true,
      "thrust": 0
     },
     "curve": {
      "kind": "boomer-perpendicular"
     }
    }
   }
  },
  "raon": {
   "movementTicks": 45,
   "gravity": 392,
   "flightModel": "native-ballistic",
   "launchSpeedMult": 0.9565217391304348,
   "timeDelayPerSecond": 12,
   "baseDelay": 750,
   "mobility": 95,
   "firingSide": null,
   "body": {
    "width": 28,
    "height": 24,
    "bottomOffset": 0
   },
   "shots": {
    "shot1": {
     "shotType": "Explosion",
     "baseDamage": 130,
     "delay": 760,
     "angleRange": [
      10,
      50
     ],
     "trueAngle": [
      10,
      50
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 30,
     "projectileCount": 3,
     "fuseMs": null,
     "nextVolleyStartMs": 1000,
     "muzzle": {
      "x": 15.342990137617711,
      "y": -31.457791620470847
     },
     "aimOffset": {
      "angleDeg": 64,
      "length": 35
     },
     "nativeImpact": {
      "size": 54,
      "horizontalScale": 130
     },
     "volleyPlan": [
      {
       "delayMs": 0,
       "worldAngleOff": null,
       "speedOff": null,
       "weavePhase": null,
       "currentWaveId": 5
      },
      {
       "delayMs": 0,
       "worldAngleOff": null,
       "speedOff": null,
       "weavePhase": null,
       "currentWaveId": 6
      },
      {
       "delayMs": 0,
       "worldAngleOff": null,
       "speedOff": null,
       "weavePhase": null,
       "currentWaveId": 7
      }
     ],
     "weave": {
      "profile": "retained-current-wave",
      "radius": null,
      "hz": null
     }
    },
    "shot2": {
     "shotType": "Explosion",
     "baseDamage": 198,
     "delay": 960,
     "angleRange": [
      10,
      50
     ],
     "trueAngle": [
      10,
      50
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 30,
     "projectileCount": 2,
     "fuseMs": null,
     "nextVolleyStartMs": 1000,
     "muzzle": {
      "x": 15.342990137617711,
      "y": -31.457791620470847
     },
     "aimOffset": {
      "angleDeg": 64,
      "length": 35
     },
     "nativeImpact": {
      "size": 42,
      "horizontalScale": 122
     },
     "volleyPlan": [
      {
       "delayMs": 0,
       "worldAngleOff": null,
       "speedOff": 30,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 0,
       "worldAngleOff": null,
       "speedOff": -30,
       "weavePhase": null,
       "currentWaveId": null
      }
     ]
    },
    "ss": {
     "shotType": "Explosion",
     "baseDamage": 450,
     "delay": 1320,
     "angleRange": [
      10,
      50
     ],
     "trueAngle": [
      10,
      50
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 44,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 15.342990137617711,
      "y": -31.457791620470847
     },
     "aimOffset": {
      "angleDeg": 64,
      "length": 35
     },
     "nativeImpact": {
      "size": 42,
      "horizontalScale": 130
     }
    }
   }
  },
  "lightning": {
   "movementTicks": 70,
   "gravity": 360,
   "flightModel": "native-ballistic",
   "launchSpeedMult": 1.0217391304347827,
   "timeDelayPerSecond": 11,
   "baseDelay": 700,
   "mobility": 115,
   "firingSide": null,
   "body": {
    "width": 28,
    "height": 24,
    "bottomOffset": 0
   },
   "shots": {
    "shot1": {
     "shotType": "Electric",
     "baseDamage": 180,
     "delay": 680,
     "angleRange": [
      18,
      50
     ],
     "trueAngle": [
      23,
      45
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 40,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": 1000,
     "muzzle": {
      "x": 23.316448,
      "y": -37.314116
     },
     "aimOffset": {
      "angleDeg": 58,
      "length": 44
     },
     "nativeImpact": {
      "size": 54,
      "horizontalScale": 134
     },
     "fixedElectric": {
      "radius": 70
     },
     "forceImmune": true
    },
    "shot2": {
     "shotType": "Electric",
     "baseDamage": 210,
     "delay": 780,
     "angleRange": [
      18,
      50
     ],
     "trueAngle": [
      23,
      45
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 40,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": 1000,
     "muzzle": {
      "x": 23.316448,
      "y": -37.314116
     },
     "aimOffset": {
      "angleDeg": 58,
      "length": 44
     },
     "nativeImpact": {
      "size": 40,
      "horizontalScale": 143
     },
     "fixedElectric": {
      "radius": 70
     },
     "forceImmune": true
    },
    "ss": {
     "shotType": "Electric",
     "baseDamage": 300,
     "delay": 1230,
     "angleRange": [
      18,
      50
     ],
     "trueAngle": [
      18,
      50
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 60,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 23.316448,
      "y": -37.314116
     },
     "aimOffset": {
      "angleDeg": 58,
      "length": 44
     },
     "nativeImpact": {
      "size": 40,
      "horizontalScale": 143
     },
     "fixedElectric": {
      "radius": 120
     },
     "forceImmune": true
    }
   }
  },
  "jd": {
   "movementTicks": 80,
   "gravity": 392,
   "flightModel": "native-ballistic",
   "launchSpeedMult": 1.0869565217391304,
   "timeDelayPerSecond": 13,
   "baseDelay": 750,
   "mobility": 120,
   "firingSide": null,
   "body": {
    "width": 28,
    "height": 24,
    "bottomOffset": 0
   },
   "shots": {
    "shot1": {
     "shotType": "Electric",
     "baseDamage": 180,
     "delay": 740,
     "angleRange": [
      15,
      45
     ],
     "trueAngle": [
      15,
      45
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 42,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 16.857297,
      "y": -41.723273
     },
     "aimOffset": {
      "angleDeg": 68,
      "length": 45
     },
     "nativeImpact": {
      "size": 64,
      "horizontalScale": 144
     },
     "fixedElectric": {
      "radius": 70
     }
    },
    "shot2": {
     "shotType": "Electric",
     "baseDamage": 330,
     "delay": 890,
     "angleRange": [
      15,
      45
     ],
     "trueAngle": [
      15,
      45
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 36,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": 1000,
     "muzzle": {
      "x": 16.857297,
      "y": -41.723273
     },
     "aimOffset": {
      "angleDeg": 68,
      "length": 45
     },
     "nativeImpact": {
      "size": 72,
      "horizontalScale": 144
     }
    },
    "ss": {
     "shotType": "Electric",
     "baseDamage": 50,
     "delay": 1290,
     "angleRange": [
      15,
      45
     ],
     "trueAngle": [
      15,
      45
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 50,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 16.857297,
      "y": -41.723273
     },
     "aimOffset": {
      "angleDeg": 68,
      "length": 45
     },
     "nativeImpact": {
      "size": 30,
      "horizontalScale": 124
     }
    }
   }
  },
  "asate": {
   "movementTicks": 55,
   "gravity": 392,
   "flightModel": "native-ballistic",
   "launchSpeedMult": 0.9782608695652174,
   "timeDelayPerSecond": 11,
   "baseDelay": 680,
   "mobility": 130,
   "firingSide": null,
   "body": {
    "width": 28,
    "height": 24,
    "bottomOffset": 4
   },
   "shots": {
    "shot1": {
     "shotType": "Laser",
     "baseDamage": 190,
     "delay": 730,
     "angleRange": [
      20,
      60
     ],
     "trueAngle": [
      20,
      60
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 20,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 23,
      "y": -19.25
     },
     "aimOffset": {
      "angleDeg": 40,
      "length": 30
     },
     "nativeImpact": {
      "size": 64,
      "horizontalScale": 144
     },
     "satellite": {
      "beams": 1
     }
    },
    "shot2": {
     "shotType": "Laser",
     "baseDamage": 160,
     "delay": 880,
     "angleRange": [
      20,
      60
     ],
     "trueAngle": [
      20,
      60
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 20,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 23,
      "y": -19.25
     },
     "aimOffset": {
      "angleDeg": 40,
      "length": 30
     },
     "nativeImpact": {
      "size": 56,
      "horizontalScale": 134
     },
     "satellite": {
      "beams": 3
     }
    },
    "ss": {
     "shotType": "Laser",
     "baseDamage": 140,
     "delay": 1280,
     "angleRange": [
      25,
      55
     ],
     "trueAngle": [
      25,
      55
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 20,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 23,
      "y": -19.25
     },
     "aimOffset": {
      "angleDeg": 40,
      "length": 30
     },
     "nativeImpact": {
      "size": 54,
      "horizontalScale": 134
     },
     "satellite": {
      "beams": 6
     }
    }
   }
  },
  "ice": {
   "movementTicks": 53,
   "gravity": 392,
   "flightModel": "native-ballistic",
   "launchSpeedMult": 1.0869565217391304,
   "timeDelayPerSecond": 13,
   "baseDelay": 740,
   "mobility": 115,
   "firingSide": null,
   "body": {
    "width": 28,
    "height": 24,
    "bottomOffset": 0
   },
   "shots": {
    "shot1": {
     "shotType": "Physical",
     "baseDamage": 200,
     "delay": 740,
     "angleRange": [
      20,
      70
     ],
     "trueAngle": [
      30,
      60
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 38,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 26.495963,
      "y": -42.402405
     },
     "aimOffset": {
      "angleDeg": 58,
      "length": 50
     },
     "nativeImpact": {
      "size": 66,
      "horizontalScale": 144
     }
    },
    "shot2": {
     "shotType": "Physical",
     "baseDamage": 320,
     "delay": 890,
     "angleRange": [
      20,
      70
     ],
     "trueAngle": [
      30,
      60
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 34,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 30.641778,
      "y": -25.711504
     },
     "aimOffset": {
      "angleDeg": 40,
      "length": 40
     },
     "nativeImpact": {
      "size": 60,
      "horizontalScale": 144
     }
    },
    "ss": {
     "shotType": "Physical",
     "baseDamage": 430,
     "delay": 1340,
     "angleRange": [
      30,
      60
     ],
     "trueAngle": [
      30,
      60
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 46,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 30.641778,
      "y": -25.711504
     },
     "aimOffset": {
      "angleDeg": 40,
      "length": 40
     },
     "nativeImpact": {
      "size": 80,
      "horizontalScale": 134
     }
    }
   }
  },
  "turtle": {
   "movementTicks": 40,
   "gravity": 392,
   "flightModel": "native-ballistic",
   "launchSpeedMult": 1,
   "timeDelayPerSecond": 12,
   "baseDelay": 690,
   "mobility": 100,
   "firingSide": null,
   "body": {
    "width": 28,
    "height": 24,
    "bottomOffset": 0
   },
   "shots": {
    "shot1": {
     "shotType": "Physical",
     "baseDamage": 230,
     "delay": 755,
     "angleRange": [
      25,
      55
     ],
     "trueAngle": [
      25,
      55
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 34,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": 1000,
     "muzzle": {
      "x": 24.6869805963,
      "y": -33.9787137637
     },
     "aimOffset": {
      "angleDeg": 54,
      "length": 42
     },
     "nativeImpact": {
      "size": 62,
      "horizontalScale": 134
     }
    },
    "shot2": {
     "shotType": "Physical",
     "baseDamage": 230,
     "delay": 890,
     "angleRange": [
      25,
      55
     ],
     "trueAngle": [
      25,
      55
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 55,
     "projectileCount": 2,
     "fuseMs": null,
     "nextVolleyStartMs": 1000,
     "muzzle": {
      "x": 24.6869805963,
      "y": -33.9787137637
     },
     "aimOffset": {
      "angleDeg": 54,
      "length": 42
     },
     "nativeImpact": {
      "size": 45,
      "horizontalScale": 114
     },
     "volleyPlan": [
      {
       "delayMs": 0,
       "worldAngleOff": null,
       "speedOff": null,
       "weavePhase": 3.141592653589793,
       "currentWaveId": null
      },
      {
       "delayMs": 0,
       "worldAngleOff": null,
       "speedOff": null,
       "weavePhase": 0,
       "currentWaveId": null
      }
     ],
     "weave": {
      "profile": "turtle-s2-current",
      "radius": 25,
      "hz": 1.6753151904410035
     }
    },
    "ss": {
     "shotType": "Physical",
     "baseDamage": 330,
     "delay": 1330,
     "angleRange": [
      25,
      55
     ],
     "trueAngle": [
      25,
      55
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 30,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 24.6869805963,
      "y": -33.9787137637
     },
     "aimOffset": {
      "angleDeg": 54,
      "length": 42
     },
     "nativeImpact": {
      "size": 50,
      "horizontalScale": 120
     },
     "split": {
      "afterMs": 2100,
      "count": 6,
      "spreadDeg": 8,
      "transformDurationMs": 500,
      "childBlastRadius": 55,
      "childRequiresLivingTarget": true,
      "childVelocityScale": {
       "x": 0.5,
       "y": 1
      }
     }
    }
   }
  },
  "grub": {
   "movementTicks": 55,
   "gravity": 392,
   "flightModel": "native-ballistic",
   "launchSpeedMult": 1.0869565217391304,
   "timeDelayPerSecond": 11,
   "baseDelay": 740,
   "mobility": 125,
   "firingSide": null,
   "body": {
    "width": 28,
    "height": 24,
    "bottomOffset": 0
   },
   "shots": {
    "shot1": {
     "shotType": "Electric",
     "baseDamage": 190,
     "delay": 750,
     "angleRange": [
      25,
      65
     ],
     "trueAngle": [
      30,
      60
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 34,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 21.196770569328194,
      "y": -33.921923846257044
     },
     "aimOffset": {
      "angleDeg": 58,
      "length": 40
     },
     "nativeImpact": {
      "size": 50,
      "horizontalScale": 104
     }
    },
    "shot2": {
     "shotType": "Electric",
     "baseDamage": 107,
     "delay": 980,
     "angleRange": [
      25,
      65
     ],
     "trueAngle": [
      30,
      60
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 26,
     "projectileCount": 4,
     "fuseMs": 3000,
     "nextVolleyStartMs": 1000,
     "muzzle": {
      "x": 21.196770569328194,
      "y": -33.921923846257044
     },
     "aimOffset": {
      "angleDeg": 58,
      "length": 40
     },
     "nativeImpact": {
      "size": 48,
      "horizontalScale": 120
     },
     "volleyPlan": [
      {
       "delayMs": 0,
       "worldAngleOff": 4,
       "speedOff": 10,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 0,
       "worldAngleOff": 2,
       "speedOff": 5,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 0,
       "worldAngleOff": 0,
       "speedOff": 0,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 0,
       "worldAngleOff": -2,
       "speedOff": -5,
       "weavePhase": null,
       "currentWaveId": null
      }
     ],
     "bounce": {
      "restitution": 0.5,
      "minSpeed": 75,
      "maxSpeed": 200,
      "edges": true,
      "fuseOnTornadoEntry": true,
      "hasCeilingSpread": true
     }
    },
    "ss": {
     "shotType": "Electric",
     "baseDamage": 27,
     "delay": 1300,
     "angleRange": [
      25,
      65
     ],
     "trueAngle": [
      25,
      65
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 46,
     "projectileCount": null,
     "fuseMs": 2000,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 21.196770569328194,
      "y": -33.921923846257044
     },
     "aimOffset": {
      "angleDeg": 58,
      "length": 40
     },
     "nativeImpact": {
      "size": 36,
      "horizontalScale": 100
     },
     "bounce": {
      "restitution": 0.5,
      "minSpeed": 75,
      "maxSpeed": 200,
      "edges": true,
      "fuseOnTornadoEntry": null,
      "hasCeilingSpread": true
     },
     "periodicOnly": true
    }
   }
  },
  "aduka": {
   "movementTicks": 45,
   "gravity": 376,
   "flightModel": "native-ballistic",
   "launchSpeedMult": 1.0434782608695652,
   "timeDelayPerSecond": 12,
   "baseDelay": 710,
   "mobility": 115,
   "firingSide": "rear",
   "body": {
    "width": 28,
    "height": 24,
    "bottomOffset": 0
   },
   "shots": {
    "shot1": {
     "shotType": "Electric",
     "baseDamage": 230,
     "delay": 770,
     "angleRange": [
      10,
      50
     ],
     "trueAngle": [
      10,
      50
     ],
     "secondaryTrueAngle": [
      180,
      180
     ],
     "projectileWeight": 1.2,
     "blastRadius": 66,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": 1000,
     "muzzle": {
      "x": -25.711504,
      "y": -30.641778
     },
     "aimOffset": {
      "angleDeg": 130,
      "length": 40
     },
     "nativeImpact": {
      "size": 64,
      "horizontalScale": 120
     },
     "fixedElectric": {
      "radius": 70
     }
    },
    "shot2": {
     "shotType": "Electric",
     "baseDamage": 0,
     "delay": 910,
     "angleRange": [
      10,
      50
     ],
     "trueAngle": [
      10,
      50
     ],
     "secondaryTrueAngle": [
      180,
      180
     ],
     "projectileWeight": 1.2,
     "blastRadius": 80,
     "projectileCount": 3,
     "fuseMs": null,
     "nextVolleyStartMs": 1000,
     "muzzle": {
      "x": -25.711504,
      "y": -30.641778
     },
     "aimOffset": {
      "angleDeg": 130,
      "length": 40
     },
     "nativeImpact": {
      "size": 0,
      "horizontalScale": 0
     },
     "volleyPlan": [
      {
       "delayMs": 0,
       "worldAngleOff": null,
       "speedOff": null,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 300,
       "worldAngleOff": null,
       "speedOff": null,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 600,
       "worldAngleOff": null,
       "speedOff": null,
       "weavePhase": null,
       "currentWaveId": null
      }
     ],
     "forceImmune": true
    },
    "ss": {
     "shotType": "Electric",
     "baseDamage": 0,
     "delay": 1320,
     "angleRange": [
      10,
      50
     ],
     "trueAngle": [
      10,
      50
     ],
     "secondaryTrueAngle": [
      180,
      180
     ],
     "projectileWeight": 1.2,
     "blastRadius": 20,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": -25.711504,
      "y": -30.641778
     },
     "aimOffset": {
      "angleDeg": 130,
      "length": 40
     },
     "nativeImpact": {
      "size": 160,
      "horizontalScale": 0
     },
     "ghost": true,
     "nativeAreaContact": true,
     "thorOnPass": true
    }
   }
  },
  "kalsiddon": {
   "movementTicks": 70,
   "gravity": 392,
   "flightModel": "native-ballistic",
   "launchSpeedMult": 1.0434782608695652,
   "timeDelayPerSecond": 11,
   "baseDelay": 715,
   "mobility": 120,
   "firingSide": null,
   "body": {
    "width": 28,
    "height": 24,
    "bottomOffset": 2
   },
   "shots": {
    "shot1": {
     "shotType": "Explosion",
     "baseDamage": 200,
     "delay": 780,
     "angleRange": [
      15,
      60
     ],
     "trueAngle": [
      20,
      55
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 32,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 26.495963,
      "y": -42.402405
     },
     "aimOffset": {
      "angleDeg": 58,
      "length": 50
     },
     "nativeImpact": {
      "size": 60,
      "horizontalScale": 124
     },
     "guidedSplit": {
      "kind": "kalsiddon",
      "childCount": 2,
      "hasSecondStage": null
     }
    },
    "shot2": {
     "shotType": "Explosion",
     "baseDamage": 180,
     "delay": 930,
     "angleRange": [
      15,
      60
     ],
     "trueAngle": [
      20,
      55
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 30,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": 1000,
     "muzzle": {
      "x": 26.495963,
      "y": -42.402405
     },
     "aimOffset": {
      "angleDeg": 58,
      "length": 50
     },
     "nativeImpact": {
      "size": 60,
      "horizontalScale": 124
     },
     "guidedSplit": {
      "kind": "kalsiddon",
      "childCount": 4,
      "hasSecondStage": null
     }
    },
    "ss": {
     "shotType": "Explosion",
     "baseDamage": 410,
     "delay": 1520,
     "angleRange": [
      20,
      55
     ],
     "trueAngle": [
      20,
      55
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 30,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 26.495963,
      "y": -42.402405
     },
     "aimOffset": {
      "angleDeg": 58,
      "length": 50
     },
     "nativeImpact": {
      "size": 55,
      "horizontalScale": 124
     },
     "guidedSplit": {
      "kind": "kalsiddon",
      "childCount": 4,
      "hasSecondStage": true
     }
    }
   }
  },
  "jfrog": {
   "movementTicks": 50,
   "gravity": 368,
   "flightModel": "native-ballistic",
   "launchSpeedMult": 1.1304347826086956,
   "timeDelayPerSecond": 12,
   "baseDelay": 750,
   "mobility": 125,
   "firingSide": null,
   "body": {
    "width": 28,
    "height": 24,
    "bottomOffset": 0
   },
   "shots": {
    "shot1": {
     "shotType": "Laser",
     "baseDamage": 370,
     "delay": 850,
     "angleRange": [
      10,
      55
     ],
     "trueAngle": [
      10,
      55
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 40,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": 1000,
     "muzzle": {
      "x": 14.5,
      "y": -25.114737
     },
     "aimOffset": {
      "angleDeg": 60,
      "length": 29
     },
     "nativeImpact": {
      "size": 62,
      "horizontalScale": 72
     },
     "forceImmune": true
    },
    "shot2": {
     "shotType": "Laser",
     "baseDamage": 370,
     "delay": 850,
     "angleRange": [
      10,
      55
     ],
     "trueAngle": [
      10,
      55
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 40,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": 1000,
     "muzzle": {
      "x": 14.5,
      "y": -25.114737
     },
     "aimOffset": {
      "angleDeg": 60,
      "length": 29
     },
     "nativeImpact": {
      "size": 62,
      "horizontalScale": 72
     },
     "forceImmune": true
    },
    "ss": {
     "shotType": "Laser",
     "baseDamage": 50,
     "delay": 1250,
     "angleRange": [
      10,
      55
     ],
     "trueAngle": [
      10,
      55
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.2,
     "blastRadius": 46,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 14.5,
      "y": -25.114737
     },
     "aimOffset": {
      "angleDeg": 60,
      "length": 29
     },
     "nativeImpact": {
      "size": 34,
      "horizontalScale": 100
     },
     "forceImmune": true
    }
   }
  },
  "knight": {
   "movementTicks": 70,
   "gravity": 392,
   "flightModel": "native-ballistic",
   "launchSpeedMult": 1.0434782608695652,
   "timeDelayPerSecond": 14,
   "baseDelay": 750,
   "mobility": 110,
   "firingSide": null,
   "body": {
    "width": 28,
    "height": 24,
    "bottomOffset": 0
   },
   "shots": {
    "shot1": {
     "shotType": "Laser",
     "baseDamage": 136,
     "delay": 800,
     "angleRange": [
      10,
      80
     ],
     "trueAngle": [
      10,
      80
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.4,
     "blastRadius": 20,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 32,
      "y": -40
     },
     "aimOffset": {
      "angleDeg": 51,
      "length": 51
     },
     "nativeImpact": {
      "size": 48,
      "horizontalScale": 110
     },
     "satellite": {
      "beams": 3
     }
    },
    "shot2": {
     "shotType": "Laser",
     "baseDamage": 135,
     "delay": 950,
     "angleRange": [
      10,
      80
     ],
     "trueAngle": [
      10,
      80
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.4,
     "blastRadius": 20,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 32,
      "y": -40
     },
     "aimOffset": {
      "angleDeg": 51,
      "length": 51
     },
     "nativeImpact": {
      "size": 40,
      "horizontalScale": 120
     },
     "satellite": {
      "beams": 5
     }
    },
    "ss": {
     "shotType": "Laser",
     "baseDamage": 126,
     "delay": 1390,
     "angleRange": [
      10,
      80
     ],
     "trueAngle": [
      10,
      80
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.4,
     "blastRadius": 20,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 32,
      "y": -40
     },
     "aimOffset": {
      "angleDeg": 51,
      "length": 51
     },
     "nativeImpact": {
      "size": 40,
      "horizontalScale": 120
     },
     "satellite": {
      "beams": 8
     }
    }
   }
  },
  "dragon": {
   "movementTicks": 100,
   "gravity": 360,
   "flightModel": "native-ballistic",
   "launchSpeedMult": 1.0869565217391304,
   "timeDelayPerSecond": 13,
   "baseDelay": 750,
   "mobility": 135,
   "firingSide": null,
   "body": {
    "width": 26,
    "height": 26,
    "bottomOffset": 4
   },
   "shots": {
    "shot1": {
     "shotType": "Explosion",
     "baseDamage": 290,
     "delay": 800,
     "angleRange": [
      30,
      60
     ],
     "trueAngle": [
      30,
      60
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.4,
     "blastRadius": 42,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 32.13938048432697,
      "y": -38.302222155948904
     },
     "aimOffset": {
      "angleDeg": 50,
      "length": 50
     },
     "nativeImpact": {
      "size": 58,
      "horizontalScale": 136
     }
    },
    "shot2": {
     "shotType": "Explosion",
     "baseDamage": 200,
     "delay": 950,
     "angleRange": [
      30,
      60
     ],
     "trueAngle": [
      30,
      60
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.4,
     "blastRadius": 30,
     "projectileCount": 4,
     "fuseMs": null,
     "nextVolleyStartMs": 1000,
     "muzzle": {
      "x": 32.13938048432697,
      "y": -38.302222155948904
     },
     "aimOffset": {
      "angleDeg": 50,
      "length": 50
     },
     "nativeImpact": {
      "size": 54,
      "horizontalScale": 130
     },
     "volleyPlan": [
      {
       "delayMs": 0,
       "worldAngleOff": 1,
       "speedOff": 20,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 250,
       "worldAngleOff": -1,
       "speedOff": -20,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 500,
       "worldAngleOff": 1,
       "speedOff": 20,
       "weavePhase": null,
       "currentWaveId": null
      },
      {
       "delayMs": 750,
       "worldAngleOff": -1,
       "speedOff": -20,
       "weavePhase": null,
       "currentWaveId": null
      }
     ]
    },
    "ss": {
     "shotType": "Explosion",
     "baseDamage": 160,
     "delay": 1390,
     "angleRange": [
      30,
      60
     ],
     "trueAngle": [
      30,
      60
     ],
     "secondaryTrueAngle": [
      0,
      0
     ],
     "projectileWeight": 1.4,
     "blastRadius": 25,
     "projectileCount": null,
     "fuseMs": null,
     "nextVolleyStartMs": null,
     "muzzle": {
      "x": 32.13938048432697,
      "y": -38.302222155948904
     },
     "aimOffset": {
      "angleDeg": 50,
      "length": 50
     },
     "nativeImpact": {
      "size": 54,
      "horizontalScale": 130
     },
     "burst": {
      "kind": "dragon-current-fan",
      "count": null
     }
    }
   }
  }
 }
});
