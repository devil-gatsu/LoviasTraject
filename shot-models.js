/* GBW modelos de tiro por mobile (54 entradas).
   rea = parâmetros descritivos REA (bundle dfc5227e…); fit = calibração com dados reais.
   status: descritivo = só REA | parcial = física parcial ajustada | calibrado = mira validada no backtest.
   Gerado por gen-models.js — não editar à mão. */
globalThis.GBWShotModels=Object.freeze({
 "revision": "models-2026-10-14",
 "globals": {
  "tickSec": 0.05,
  "chargeFullMs": 2400,
  "windK": {
   "value": 3.8,
   "unit": "px/s² por ponto de vento",
   "frame": "tela (x→dir, y↓), dir=(-angleDeg)",
   "state": "inferido-10-amostras"
  },
  "baseSpeed": {
   "value": 950,
   "unit": "px/s a power=100, mult=1.0",
   "state": "hipótese-grupo-A-mobile-desconhecido"
  },
  "directionModel": {
   "formula": "worldAngle = (facing==right ? angle : 180-angle) - bodyTilt; display = world>90 ? 180-world : world",
   "rear": "firingSide 'rear' inverte o facing antes (ih())",
   "screenV0": "vx = speed*cos(worldRad), vy = -speed*sin(worldRad)  [tela: x dir, y baixo]",
   "evidence": "ui-C5qEioCu.js playerWorldAngle/ah + diag 45/left/tilt34 -> 101/79 + grupo A fecha com tilt -13.4",
   "state": "autoritativo-cliente"
  },
  "muzzleSource": {
   "formula": "mx=cos(aim)*len (ou muzzle.x); my=-sin(aim)*len (ou muzzle.y); fx=facing==right?mx:-mx; src={x+fx*cos(tilt)-my*sin(tilt), y+fx*sin(tilt)+my*cos(tilt)}",
   "state": "autoritativo-playbook-injetado + bundle"
  }
 },
 "models": {
  "armor:shot1": {
   "id": "armor:shot1",
   "mobile": "armor",
   "shot": "shot1",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 1,
    "projectileWeight": 1.2,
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
    "blastRadius": 45,
    "delay": 775,
    "muzzle": {
     "x": 20.317,
     "y": -26
    },
    "aimOffset": {
     "angleDeg": 52,
     "length": 33
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": []
   },
   "fit": null,
   "required": {
    "powers": [
     30,
     60
    ],
    "angles": [
     30,
     45,
     60
    ],
    "need": "6 tiros próprios c/ mira logada (angle/power/facing/bodyTilt/wind)"
   }
  },
  "armor:shot2": {
   "id": "armor:shot2",
   "mobile": "armor",
   "shot": "shot2",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 1,
    "projectileWeight": 1.2,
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
    "blastRadius": 40,
    "delay": 980,
    "muzzle": {
     "x": 20.317,
     "y": -26
    },
    "aimOffset": {
     "angleDeg": 52,
     "length": 33
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "doubleImpact"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     40,
     70
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (volley/weave exigem pares por disparo)"
   }
  },
  "armor:ss": {
   "id": "armor:ss",
   "mobile": "armor",
   "shot": "ss",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 1,
    "projectileWeight": 1.2,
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
    "blastRadius": 55,
    "delay": 1475,
    "muzzle": {
     "x": 20.317,
     "y": -26
    },
    "aimOffset": {
     "angleDeg": 52,
     "length": 33
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "transform"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     50,
     80
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (guiados/splits: caso a caso)"
   }
  },
  "mage:shot1": {
   "id": "mage:shot1",
   "mobile": "mage",
   "shot": "shot1",
   "status": "descritivo",
   "rea": {
    "gravity": 360,
    "launchSpeedMult": 0.9782608695652174,
    "projectileWeight": 1.2,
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
    "blastRadius": 40,
    "delay": 700,
    "muzzle": {
     "x": 26.473,
     "y": -42.412
    },
    "aimOffset": {
     "angleDeg": 58,
     "length": 50
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": []
   },
   "fit": null,
   "required": {
    "powers": [
     30,
     60
    ],
    "angles": [
     30,
     45,
     60
    ],
    "need": "6 tiros próprios c/ mira logada (angle/power/facing/bodyTilt/wind)"
   }
  },
  "mage:shot2": {
   "id": "mage:shot2",
   "mobile": "mage",
   "shot": "shot2",
   "status": "descritivo",
   "rea": {
    "gravity": 360,
    "launchSpeedMult": 0.9782608695652174,
    "projectileWeight": 1.2,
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
    "blastRadius": 34,
    "delay": 830,
    "muzzle": {
     "x": 26.473,
     "y": -42.412
    },
    "aimOffset": {
     "angleDeg": 58,
     "length": 50
    },
    "firingSide": "front",
    "projectileCount": 2,
    "fuseMs": null,
    "specials": [
     "volleyPlan",
     "weave"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     40,
     70
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (volley/weave exigem pares por disparo)"
   }
  },
  "mage:ss": {
   "id": "mage:ss",
   "mobile": "mage",
   "shot": "ss",
   "status": "descritivo",
   "rea": {
    "gravity": 360,
    "launchSpeedMult": 0.9782608695652174,
    "projectileWeight": 1.2,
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
    "blastRadius": 70,
    "delay": 1225,
    "muzzle": {
     "x": 26.473,
     "y": -42.412
    },
    "aimOffset": {
     "angleDeg": 58,
     "length": 50
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "shieldStrip",
     "disablesShieldRegen"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     50,
     80
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (guiados/splits: caso a caso)"
   }
  },
  "nak:shot1": {
   "id": "nak:shot1",
   "mobile": "nak",
   "shot": "shot1",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 0.8913043478260869,
    "projectileWeight": 1.2,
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
    "blastRadius": 38,
    "delay": 760,
    "muzzle": {
     "x": -25.711504,
     "y": -30.641778
    },
    "aimOffset": {
     "angleDeg": 130,
     "length": 40
    },
    "firingSide": "rear",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": []
   },
   "fit": null,
   "required": {
    "powers": [
     30,
     60
    ],
    "angles": [
     30,
     45,
     60
    ],
    "need": "6 tiros próprios c/ mira logada (angle/power/facing/bodyTilt/wind)"
   }
  },
  "nak:shot2": {
   "id": "nak:shot2",
   "mobile": "nak",
   "shot": "shot2",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 0.8913043478260869,
    "projectileWeight": 1.2,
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
    "blastRadius": 42,
    "delay": 940,
    "muzzle": {
     "x": -25.711504,
     "y": -30.641778
    },
    "aimOffset": {
     "angleDeg": 130,
     "length": 40
    },
    "firingSide": "rear",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "digs"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     40,
     70
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (volley/weave exigem pares por disparo)"
   }
  },
  "nak:ss": {
   "id": "nak:ss",
   "mobile": "nak",
   "shot": "ss",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 0.8913043478260869,
    "projectileWeight": 1.2,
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
    "blastRadius": 45,
    "delay": 1210,
    "muzzle": {
     "x": -25.711504,
     "y": -30.641778
    },
    "aimOffset": {
     "angleDeg": 130,
     "length": 40
    },
    "firingSide": "rear",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "ghost",
     "nativeAreaContact"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     50,
     80
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (guiados/splits: caso a caso)"
   }
  },
  "trico:shot1": {
   "id": "trico:shot1",
   "mobile": "trico",
   "shot": "shot1",
   "status": "parcial",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 0.9347826086956522,
    "projectileWeight": 1.2,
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
    "blastRadius": 42,
    "delay": 745,
    "muzzle": {
     "x": 26.495963,
     "y": -42.402405
    },
    "aimOffset": {
     "angleDeg": 58,
     "length": 50
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": []
   },
   "fit": {
    "gravityConfirmed": 392,
    "windK": 3.8,
    "note": "vento+gravidade ok (10 amostras); falta mapa v0(angle/power) c/ mira logada"
   },
   "required": {
    "powers": [
     30,
     60
    ],
    "angles": [
     30,
     45,
     60
    ],
    "need": "6 tiros próprios c/ mira logada (angle/power/facing/bodyTilt/wind)"
   }
  },
  "trico:shot2": {
   "id": "trico:shot2",
   "mobile": "trico",
   "shot": "shot2",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 0.9347826086956522,
    "projectileWeight": 1.2,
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
    "blastRadius": 30,
    "delay": 890,
    "muzzle": {
     "x": 26.495963,
     "y": -42.402405
    },
    "aimOffset": {
     "angleDeg": 58,
     "length": 50
    },
    "firingSide": "front",
    "projectileCount": 3,
    "fuseMs": null,
    "specials": [
     "volleyPlan",
     "weave"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     40,
     70
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (volley/weave exigem pares por disparo)"
   }
  },
  "trico:ss": {
   "id": "trico:ss",
   "mobile": "trico",
   "shot": "ss",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 0.9347826086956522,
    "projectileWeight": 1.2,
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
    "blastRadius": 46,
    "delay": 1360,
    "muzzle": {
     "x": 26.495963,
     "y": -42.402405
    },
    "aimOffset": {
     "angleDeg": 58,
     "length": 50
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "burst"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     50,
     80
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (guiados/splits: caso a caso)"
   }
  },
  "bigfoot:shot1": {
   "id": "bigfoot:shot1",
   "mobile": "bigfoot",
   "shot": "shot1",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 0.9130434782608695,
    "projectileWeight": 1.2,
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
    "blastRadius": 26,
    "delay": 800,
    "muzzle": {
     "x": 26.495963,
     "y": -42.402405
    },
    "aimOffset": {
     "angleDeg": 58,
     "length": 50
    },
    "firingSide": "front",
    "projectileCount": 4,
    "fuseMs": null,
    "specials": [
     "volleyPlan"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     30,
     60
    ],
    "angles": [
     30,
     45,
     60
    ],
    "need": "6 tiros próprios c/ mira logada (angle/power/facing/bodyTilt/wind)"
   }
  },
  "bigfoot:shot2": {
   "id": "bigfoot:shot2",
   "mobile": "bigfoot",
   "shot": "shot2",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 0.9130434782608695,
    "projectileWeight": 1.2,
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
    "blastRadius": 24,
    "delay": 920,
    "muzzle": {
     "x": 26.495963,
     "y": -42.402405
    },
    "aimOffset": {
     "angleDeg": 58,
     "length": 50
    },
    "firingSide": "front",
    "projectileCount": 6,
    "fuseMs": null,
    "specials": [
     "volleyPlan"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     40,
     70
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (volley/weave exigem pares por disparo)"
   }
  },
  "bigfoot:ss": {
   "id": "bigfoot:ss",
   "mobile": "bigfoot",
   "shot": "ss",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 0.9130434782608695,
    "projectileWeight": 1.2,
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
    "blastRadius": 26,
    "delay": 1360,
    "muzzle": {
     "x": 26.495963,
     "y": -42.402405
    },
    "aimOffset": {
     "angleDeg": 58,
     "length": 50
    },
    "firingSide": "front",
    "projectileCount": 8,
    "fuseMs": null,
    "specials": [
     "volleyPlan"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     50,
     80
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (guiados/splits: caso a caso)"
   }
  },
  "boomer:shot1": {
   "id": "boomer:shot1",
   "mobile": "boomer",
   "shot": "shot1",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 0.7608695652173914,
    "projectileWeight": 1.5,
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
    "blastRadius": 40,
    "delay": 740,
    "muzzle": {
     "x": 10.2606042998,
     "y": -28.1907786236
    },
    "aimOffset": {
     "angleDeg": 70,
     "length": 30
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "curve"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     30,
     60
    ],
    "angles": [
     30,
     45,
     60
    ],
    "need": "6 tiros próprios c/ mira logada (angle/power/facing/bodyTilt/wind)"
   }
  },
  "boomer:shot2": {
   "id": "boomer:shot2",
   "mobile": "boomer",
   "shot": "shot2",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 0.7608695652173914,
    "projectileWeight": 1.5,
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
    "blastRadius": 28,
    "delay": 880,
    "muzzle": {
     "x": 10.2606042998,
     "y": -28.1907786236
    },
    "aimOffset": {
     "angleDeg": 70,
     "length": 30
    },
    "firingSide": "front",
    "projectileCount": 4,
    "fuseMs": null,
    "specials": [
     "volleyPlan",
     "curve"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     40,
     70
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (volley/weave exigem pares por disparo)"
   }
  },
  "boomer:ss": {
   "id": "boomer:ss",
   "mobile": "boomer",
   "shot": "ss",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 0.7608695652173914,
    "projectileWeight": 1.5,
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
    "blastRadius": 48,
    "delay": 1280,
    "muzzle": {
     "x": 10.2606042998,
     "y": -28.1907786236
    },
    "aimOffset": {
     "angleDeg": 70,
     "length": 30
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "transform",
     "curve"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     50,
     80
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (guiados/splits: caso a caso)"
   }
  },
  "raon:shot1": {
   "id": "raon:shot1",
   "mobile": "raon",
   "shot": "shot1",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 0.9565217391304348,
    "projectileWeight": 1.2,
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
    "blastRadius": 30,
    "delay": 760,
    "muzzle": {
     "x": 15.342990137617711,
     "y": -31.457791620470847
    },
    "aimOffset": {
     "angleDeg": 64,
     "length": 35
    },
    "firingSide": "front",
    "projectileCount": 3,
    "fuseMs": null,
    "specials": [
     "volleyPlan",
     "weave"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     30,
     60
    ],
    "angles": [
     30,
     45,
     60
    ],
    "need": "6 tiros próprios c/ mira logada (angle/power/facing/bodyTilt/wind)"
   }
  },
  "raon:shot2": {
   "id": "raon:shot2",
   "mobile": "raon",
   "shot": "shot2",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 0.9565217391304348,
    "projectileWeight": 1.2,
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
    "blastRadius": 30,
    "delay": 960,
    "muzzle": {
     "x": 15.342990137617711,
     "y": -31.457791620470847
    },
    "aimOffset": {
     "angleDeg": 64,
     "length": 35
    },
    "firingSide": "front",
    "projectileCount": 2,
    "fuseMs": null,
    "specials": [
     "volleyPlan"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     40,
     70
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (volley/weave exigem pares por disparo)"
   }
  },
  "raon:ss": {
   "id": "raon:ss",
   "mobile": "raon",
   "shot": "ss",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 0.9565217391304348,
    "projectileWeight": 1.2,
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
    "blastRadius": 44,
    "delay": 1320,
    "muzzle": {
     "x": 15.342990137617711,
     "y": -31.457791620470847
    },
    "aimOffset": {
     "angleDeg": 64,
     "length": 35
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": []
   },
   "fit": null,
   "required": {
    "powers": [
     50,
     80
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (guiados/splits: caso a caso)"
   }
  },
  "lightning:shot1": {
   "id": "lightning:shot1",
   "mobile": "lightning",
   "shot": "shot1",
   "status": "descritivo",
   "rea": {
    "gravity": 360,
    "launchSpeedMult": 1.0217391304347827,
    "projectileWeight": 1.2,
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
    "blastRadius": 40,
    "delay": 680,
    "muzzle": {
     "x": 23.316448,
     "y": -37.314116
    },
    "aimOffset": {
     "angleDeg": 58,
     "length": 44
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "fixedElectric",
     "forceImmune"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     30,
     60
    ],
    "angles": [
     30,
     45,
     60
    ],
    "need": "6 tiros próprios c/ mira logada (angle/power/facing/bodyTilt/wind)"
   }
  },
  "lightning:shot2": {
   "id": "lightning:shot2",
   "mobile": "lightning",
   "shot": "shot2",
   "status": "descritivo",
   "rea": {
    "gravity": 360,
    "launchSpeedMult": 1.0217391304347827,
    "projectileWeight": 1.2,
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
    "blastRadius": 40,
    "delay": 780,
    "muzzle": {
     "x": 23.316448,
     "y": -37.314116
    },
    "aimOffset": {
     "angleDeg": 58,
     "length": 44
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "fixedElectric",
     "forceImmune"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     40,
     70
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (volley/weave exigem pares por disparo)"
   }
  },
  "lightning:ss": {
   "id": "lightning:ss",
   "mobile": "lightning",
   "shot": "ss",
   "status": "descritivo",
   "rea": {
    "gravity": 360,
    "launchSpeedMult": 1.0217391304347827,
    "projectileWeight": 1.2,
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
    "blastRadius": 60,
    "delay": 1230,
    "muzzle": {
     "x": 23.316448,
     "y": -37.314116
    },
    "aimOffset": {
     "angleDeg": 58,
     "length": 44
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "fixedElectric",
     "forceImmune"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     50,
     80
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (guiados/splits: caso a caso)"
   }
  },
  "jd:shot1": {
   "id": "jd:shot1",
   "mobile": "jd",
   "shot": "shot1",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 1.0869565217391304,
    "projectileWeight": 1.2,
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
    "blastRadius": 42,
    "delay": 740,
    "muzzle": {
     "x": 16.857297,
     "y": -41.723273
    },
    "aimOffset": {
     "angleDeg": 68,
     "length": 45
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "fixedElectric"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     30,
     60
    ],
    "angles": [
     30,
     45,
     60
    ],
    "need": "6 tiros próprios c/ mira logada (angle/power/facing/bodyTilt/wind)"
   }
  },
  "jd:shot2": {
   "id": "jd:shot2",
   "mobile": "jd",
   "shot": "shot2",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 1.0869565217391304,
    "projectileWeight": 1.2,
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
    "blastRadius": 36,
    "delay": 890,
    "muzzle": {
     "x": 16.857297,
     "y": -41.723273
    },
    "aimOffset": {
     "angleDeg": 68,
     "length": 45
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": []
   },
   "fit": null,
   "required": {
    "powers": [
     40,
     70
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (volley/weave exigem pares por disparo)"
   }
  },
  "jd:ss": {
   "id": "jd:ss",
   "mobile": "jd",
   "shot": "ss",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 1.0869565217391304,
    "projectileWeight": 1.2,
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
    "blastRadius": 50,
    "delay": 1290,
    "muzzle": {
     "x": 16.857297,
     "y": -41.723273
    },
    "aimOffset": {
     "angleDeg": 68,
     "length": 45
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": []
   },
   "fit": null,
   "required": {
    "powers": [
     50,
     80
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (guiados/splits: caso a caso)"
   }
  },
  "asate:shot1": {
   "id": "asate:shot1",
   "mobile": "asate",
   "shot": "shot1",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 0.9782608695652174,
    "projectileWeight": 1.2,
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
    "blastRadius": 20,
    "delay": 730,
    "muzzle": {
     "x": 23,
     "y": -19.25
    },
    "aimOffset": {
     "angleDeg": 40,
     "length": 30
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "satellite"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     30,
     60
    ],
    "angles": [
     30,
     45,
     60
    ],
    "need": "6 tiros próprios c/ mira logada (angle/power/facing/bodyTilt/wind)"
   }
  },
  "asate:shot2": {
   "id": "asate:shot2",
   "mobile": "asate",
   "shot": "shot2",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 0.9782608695652174,
    "projectileWeight": 1.2,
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
    "blastRadius": 20,
    "delay": 880,
    "muzzle": {
     "x": 23,
     "y": -19.25
    },
    "aimOffset": {
     "angleDeg": 40,
     "length": 30
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "satellite"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     40,
     70
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (volley/weave exigem pares por disparo)"
   }
  },
  "asate:ss": {
   "id": "asate:ss",
   "mobile": "asate",
   "shot": "ss",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 0.9782608695652174,
    "projectileWeight": 1.2,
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
    "blastRadius": 20,
    "delay": 1280,
    "muzzle": {
     "x": 23,
     "y": -19.25
    },
    "aimOffset": {
     "angleDeg": 40,
     "length": 30
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "satellite"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     50,
     80
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (guiados/splits: caso a caso)"
   }
  },
  "ice:shot1": {
   "id": "ice:shot1",
   "mobile": "ice",
   "shot": "shot1",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 1.0869565217391304,
    "projectileWeight": 1.2,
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
    "blastRadius": 38,
    "delay": 740,
    "muzzle": {
     "x": 26.495963,
     "y": -42.402405
    },
    "aimOffset": {
     "angleDeg": 58,
     "length": 50
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": []
   },
   "fit": null,
   "required": {
    "powers": [
     30,
     60
    ],
    "angles": [
     30,
     45,
     60
    ],
    "need": "6 tiros próprios c/ mira logada (angle/power/facing/bodyTilt/wind)"
   }
  },
  "ice:shot2": {
   "id": "ice:shot2",
   "mobile": "ice",
   "shot": "shot2",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 1.0869565217391304,
    "projectileWeight": 1.2,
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
    "blastRadius": 34,
    "delay": 890,
    "muzzle": {
     "x": 30.641778,
     "y": -25.711504
    },
    "aimOffset": {
     "angleDeg": 40,
     "length": 40
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": []
   },
   "fit": null,
   "required": {
    "powers": [
     40,
     70
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (volley/weave exigem pares por disparo)"
   }
  },
  "ice:ss": {
   "id": "ice:ss",
   "mobile": "ice",
   "shot": "ss",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 1.0869565217391304,
    "projectileWeight": 1.2,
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
    "blastRadius": 46,
    "delay": 1340,
    "muzzle": {
     "x": 30.641778,
     "y": -25.711504
    },
    "aimOffset": {
     "angleDeg": 40,
     "length": 40
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": []
   },
   "fit": null,
   "required": {
    "powers": [
     50,
     80
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (guiados/splits: caso a caso)"
   }
  },
  "turtle:shot1": {
   "id": "turtle:shot1",
   "mobile": "turtle",
   "shot": "shot1",
   "status": "parcial",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 1,
    "projectileWeight": 1.2,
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
    "blastRadius": 34,
    "delay": 755,
    "muzzle": {
     "x": 24.6869805963,
     "y": -33.9787137637
    },
    "aimOffset": {
     "angleDeg": 54,
     "length": 42
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": []
   },
   "fit": {
    "gravityConfirmed": 392,
    "windK": 3.8,
    "note": "vento+gravidade ok; falta mapa v0(angle/power) c/ mira logada"
   },
   "required": {
    "powers": [
     30,
     60
    ],
    "angles": [
     30,
     45,
     60
    ],
    "need": "6 tiros próprios c/ mira logada (angle/power/facing/bodyTilt/wind)"
   }
  },
  "turtle:shot2": {
   "id": "turtle:shot2",
   "mobile": "turtle",
   "shot": "shot2",
   "status": "parcial",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 1,
    "projectileWeight": 1.2,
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
    "blastRadius": 55,
    "delay": 890,
    "muzzle": {
     "x": 24.6869805963,
     "y": -33.9787137637
    },
    "aimOffset": {
     "angleDeg": 54,
     "length": 42
    },
    "firingSide": "front",
    "projectileCount": 2,
    "fuseMs": null,
    "specials": [
     "volleyPlan",
     "weave"
    ]
   },
   "fit": {
    "note": "volley 2 projéteis + weave radius:25 confirmados nos paths; sem modelo de dispersão ainda"
   },
   "required": {
    "powers": [
     40,
     70
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (volley/weave exigem pares por disparo)"
   }
  },
  "turtle:ss": {
   "id": "turtle:ss",
   "mobile": "turtle",
   "shot": "ss",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 1,
    "projectileWeight": 1.2,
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
    "blastRadius": 30,
    "delay": 1330,
    "muzzle": {
     "x": 24.6869805963,
     "y": -33.9787137637
    },
    "aimOffset": {
     "angleDeg": 54,
     "length": 42
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "split"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     50,
     80
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (guiados/splits: caso a caso)"
   }
  },
  "grub:shot1": {
   "id": "grub:shot1",
   "mobile": "grub",
   "shot": "shot1",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 1.0869565217391304,
    "projectileWeight": 1.2,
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
    "blastRadius": 34,
    "delay": 750,
    "muzzle": {
     "x": 21.196770569328194,
     "y": -33.921923846257044
    },
    "aimOffset": {
     "angleDeg": 58,
     "length": 40
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": []
   },
   "fit": null,
   "required": {
    "powers": [
     30,
     60
    ],
    "angles": [
     30,
     45,
     60
    ],
    "need": "6 tiros próprios c/ mira logada (angle/power/facing/bodyTilt/wind)"
   }
  },
  "grub:shot2": {
   "id": "grub:shot2",
   "mobile": "grub",
   "shot": "shot2",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 1.0869565217391304,
    "projectileWeight": 1.2,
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
    "blastRadius": 26,
    "delay": 980,
    "muzzle": {
     "x": 21.196770569328194,
     "y": -33.921923846257044
    },
    "aimOffset": {
     "angleDeg": 58,
     "length": 40
    },
    "firingSide": "front",
    "projectileCount": 4,
    "fuseMs": 3000,
    "specials": [
     "volleyPlan",
     "bounce"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     40,
     70
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (volley/weave exigem pares por disparo)"
   }
  },
  "grub:ss": {
   "id": "grub:ss",
   "mobile": "grub",
   "shot": "ss",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 1.0869565217391304,
    "projectileWeight": 1.2,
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
    "blastRadius": 46,
    "delay": 1300,
    "muzzle": {
     "x": 21.196770569328194,
     "y": -33.921923846257044
    },
    "aimOffset": {
     "angleDeg": 58,
     "length": 40
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": 2000,
    "specials": [
     "bounce"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     50,
     80
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (guiados/splits: caso a caso)"
   }
  },
  "aduka:shot1": {
   "id": "aduka:shot1",
   "mobile": "aduka",
   "shot": "shot1",
   "status": "descritivo",
   "rea": {
    "gravity": 376,
    "launchSpeedMult": 1.0434782608695652,
    "projectileWeight": 1.2,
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
    "blastRadius": 66,
    "delay": 770,
    "muzzle": {
     "x": -25.711504,
     "y": -30.641778
    },
    "aimOffset": {
     "angleDeg": 130,
     "length": 40
    },
    "firingSide": "rear",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "fixedElectric"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     30,
     60
    ],
    "angles": [
     30,
     45,
     60
    ],
    "need": "6 tiros próprios c/ mira logada (angle/power/facing/bodyTilt/wind)"
   }
  },
  "aduka:shot2": {
   "id": "aduka:shot2",
   "mobile": "aduka",
   "shot": "shot2",
   "status": "descritivo",
   "rea": {
    "gravity": 376,
    "launchSpeedMult": 1.0434782608695652,
    "projectileWeight": 1.2,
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
    "blastRadius": 80,
    "delay": 910,
    "muzzle": {
     "x": -25.711504,
     "y": -30.641778
    },
    "aimOffset": {
     "angleDeg": 130,
     "length": 40
    },
    "firingSide": "rear",
    "projectileCount": 3,
    "fuseMs": null,
    "specials": [
     "volleyPlan",
     "forceImmune"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     40,
     70
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (volley/weave exigem pares por disparo)"
   }
  },
  "aduka:ss": {
   "id": "aduka:ss",
   "mobile": "aduka",
   "shot": "ss",
   "status": "descritivo",
   "rea": {
    "gravity": 376,
    "launchSpeedMult": 1.0434782608695652,
    "projectileWeight": 1.2,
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
    "blastRadius": 20,
    "delay": 1320,
    "muzzle": {
     "x": -25.711504,
     "y": -30.641778
    },
    "aimOffset": {
     "angleDeg": 130,
     "length": 40
    },
    "firingSide": "rear",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "ghost",
     "nativeAreaContact"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     50,
     80
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (guiados/splits: caso a caso)"
   }
  },
  "kalsiddon:shot1": {
   "id": "kalsiddon:shot1",
   "mobile": "kalsiddon",
   "shot": "shot1",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 1.0434782608695652,
    "projectileWeight": 1.2,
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
    "blastRadius": 32,
    "delay": 780,
    "muzzle": {
     "x": 26.495963,
     "y": -42.402405
    },
    "aimOffset": {
     "angleDeg": 58,
     "length": 50
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "guidedSplit"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     30,
     60
    ],
    "angles": [
     30,
     45,
     60
    ],
    "need": "6 tiros próprios c/ mira logada (angle/power/facing/bodyTilt/wind)"
   }
  },
  "kalsiddon:shot2": {
   "id": "kalsiddon:shot2",
   "mobile": "kalsiddon",
   "shot": "shot2",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 1.0434782608695652,
    "projectileWeight": 1.2,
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
    "blastRadius": 30,
    "delay": 930,
    "muzzle": {
     "x": 26.495963,
     "y": -42.402405
    },
    "aimOffset": {
     "angleDeg": 58,
     "length": 50
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "guidedSplit"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     40,
     70
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (volley/weave exigem pares por disparo)"
   }
  },
  "kalsiddon:ss": {
   "id": "kalsiddon:ss",
   "mobile": "kalsiddon",
   "shot": "ss",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 1.0434782608695652,
    "projectileWeight": 1.2,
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
    "blastRadius": 30,
    "delay": 1520,
    "muzzle": {
     "x": 26.495963,
     "y": -42.402405
    },
    "aimOffset": {
     "angleDeg": 58,
     "length": 50
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "guidedSplit"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     50,
     80
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (guiados/splits: caso a caso)"
   }
  },
  "jfrog:shot1": {
   "id": "jfrog:shot1",
   "mobile": "jfrog",
   "shot": "shot1",
   "status": "descritivo",
   "rea": {
    "gravity": 368,
    "launchSpeedMult": 1.1304347826086956,
    "projectileWeight": 1.2,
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
    "blastRadius": 40,
    "delay": 850,
    "muzzle": {
     "x": 14.5,
     "y": -25.114737
    },
    "aimOffset": {
     "angleDeg": 60,
     "length": 29
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "forceImmune"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     30,
     60
    ],
    "angles": [
     30,
     45,
     60
    ],
    "need": "6 tiros próprios c/ mira logada (angle/power/facing/bodyTilt/wind)"
   }
  },
  "jfrog:shot2": {
   "id": "jfrog:shot2",
   "mobile": "jfrog",
   "shot": "shot2",
   "status": "descritivo",
   "rea": {
    "gravity": 368,
    "launchSpeedMult": 1.1304347826086956,
    "projectileWeight": 1.2,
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
    "blastRadius": 40,
    "delay": 850,
    "muzzle": {
     "x": 14.5,
     "y": -25.114737
    },
    "aimOffset": {
     "angleDeg": 60,
     "length": 29
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "forceImmune"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     40,
     70
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (volley/weave exigem pares por disparo)"
   }
  },
  "jfrog:ss": {
   "id": "jfrog:ss",
   "mobile": "jfrog",
   "shot": "ss",
   "status": "descritivo",
   "rea": {
    "gravity": 368,
    "launchSpeedMult": 1.1304347826086956,
    "projectileWeight": 1.2,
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
    "blastRadius": 46,
    "delay": 1250,
    "muzzle": {
     "x": 14.5,
     "y": -25.114737
    },
    "aimOffset": {
     "angleDeg": 60,
     "length": 29
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "forceImmune"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     50,
     80
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (guiados/splits: caso a caso)"
   }
  },
  "knight:shot1": {
   "id": "knight:shot1",
   "mobile": "knight",
   "shot": "shot1",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 1.0434782608695652,
    "projectileWeight": 1.4,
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
    "blastRadius": 20,
    "delay": 800,
    "muzzle": {
     "x": 32,
     "y": -40
    },
    "aimOffset": {
     "angleDeg": 51,
     "length": 51
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "satellite"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     30,
     60
    ],
    "angles": [
     30,
     45,
     60
    ],
    "need": "6 tiros próprios c/ mira logada (angle/power/facing/bodyTilt/wind)"
   }
  },
  "knight:shot2": {
   "id": "knight:shot2",
   "mobile": "knight",
   "shot": "shot2",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 1.0434782608695652,
    "projectileWeight": 1.4,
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
    "blastRadius": 20,
    "delay": 950,
    "muzzle": {
     "x": 32,
     "y": -40
    },
    "aimOffset": {
     "angleDeg": 51,
     "length": 51
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "satellite"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     40,
     70
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (volley/weave exigem pares por disparo)"
   }
  },
  "knight:ss": {
   "id": "knight:ss",
   "mobile": "knight",
   "shot": "ss",
   "status": "descritivo",
   "rea": {
    "gravity": 392,
    "launchSpeedMult": 1.0434782608695652,
    "projectileWeight": 1.4,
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
    "blastRadius": 20,
    "delay": 1390,
    "muzzle": {
     "x": 32,
     "y": -40
    },
    "aimOffset": {
     "angleDeg": 51,
     "length": 51
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "satellite"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     50,
     80
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (guiados/splits: caso a caso)"
   }
  },
  "dragon:shot1": {
   "id": "dragon:shot1",
   "mobile": "dragon",
   "shot": "shot1",
   "status": "descritivo",
   "rea": {
    "gravity": 360,
    "launchSpeedMult": 1.0869565217391304,
    "projectileWeight": 1.4,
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
    "blastRadius": 42,
    "delay": 800,
    "muzzle": {
     "x": 32.13938048432697,
     "y": -38.302222155948904
    },
    "aimOffset": {
     "angleDeg": 50,
     "length": 50
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": []
   },
   "fit": null,
   "required": {
    "powers": [
     30,
     60
    ],
    "angles": [
     30,
     45,
     60
    ],
    "need": "6 tiros próprios c/ mira logada (angle/power/facing/bodyTilt/wind)"
   }
  },
  "dragon:shot2": {
   "id": "dragon:shot2",
   "mobile": "dragon",
   "shot": "shot2",
   "status": "descritivo",
   "rea": {
    "gravity": 360,
    "launchSpeedMult": 1.0869565217391304,
    "projectileWeight": 1.4,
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
    "blastRadius": 30,
    "delay": 950,
    "muzzle": {
     "x": 32.13938048432697,
     "y": -38.302222155948904
    },
    "aimOffset": {
     "angleDeg": 50,
     "length": 50
    },
    "firingSide": "front",
    "projectileCount": 4,
    "fuseMs": null,
    "specials": [
     "volleyPlan"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     40,
     70
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (volley/weave exigem pares por disparo)"
   }
  },
  "dragon:ss": {
   "id": "dragon:ss",
   "mobile": "dragon",
   "shot": "ss",
   "status": "descritivo",
   "rea": {
    "gravity": 360,
    "launchSpeedMult": 1.0869565217391304,
    "projectileWeight": 1.4,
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
    "blastRadius": 25,
    "delay": 1390,
    "muzzle": {
     "x": 32.13938048432697,
     "y": -38.302222155948904
    },
    "aimOffset": {
     "angleDeg": 50,
     "length": 50
    },
    "firingSide": "front",
    "projectileCount": 1,
    "fuseMs": null,
    "specials": [
     "burst"
    ]
   },
   "fit": null,
   "required": {
    "powers": [
     50,
     80
    ],
    "angles": [
     35,
     50
    ],
    "need": "4 tiros próprios (guiados/splits: caso a caso)"
   }
  }
 }
});
