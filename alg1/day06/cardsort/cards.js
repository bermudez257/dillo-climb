/* Dillo Climb · Algebra I Day 06 · Equation Builders (digital card sort). Generated from the print build. */
window.CS = {
 "day": 6,
 "title": "Equation Builders",
 "title_es": "Constructores de ecuaciones",
 "dir_en": "Match each blue card to its equation. Two equation cards have no match. Set them aside. Write the slope, the y-intercept and how you found them.",
 "dir_es": "Relaciona cada tarjeta azul con su ecuación. Dos tarjetas de ecuación no tienen pareja. Sepáralas. Escribe la pendiente, la intersección con el eje y y cómo las encontraste.",
 "blue": [
  {
   "h": "<table class=\"tb g\" style=\"width:auto;margin:3px 0\"><tr><th>x</th><td style=\"text-align:center;min-width:.32in\">0</td><td style=\"text-align:center;min-width:.32in\">1</td><td style=\"text-align:center;min-width:.32in\">2</td><td style=\"text-align:center;min-width:.32in\">3</td></tr><tr><th>y</th><td style=\"text-align:center;min-width:.32in\">-1</td><td style=\"text-align:center;min-width:.32in\">2</td><td style=\"text-align:center;min-width:.32in\">5</td><td style=\"text-align:center;min-width:.32in\">8</td></tr></table>",
   "fs": 21
  },
  {
   "h": "<svg height=\"0.88in\" style=\"background:#fff;border:1.5px solid #1c2541;border-radius:4px;vertical-align:middle\" viewbox=\"0 0 211.2 84.5\" width=\"2.2in\" xmlns=\"http://www.w3.org/2000/svg\"><line stroke=\"#e2dccd\" stroke-width=\"0.8\" x1=\"0.0\" x2=\"0.0\" y1=\"0\" y2=\"84.5\"></line><line stroke=\"#e2dccd\" stroke-width=\"0.8\" x1=\"23.5\" x2=\"23.5\" y1=\"0\" y2=\"84.5\"></line><line stroke=\"#1c2541\" stroke-width=\"1.6\" x1=\"46.9\" x2=\"46.9\" y1=\"0\" y2=\"84.5\"></line><line stroke=\"#e2dccd\" stroke-width=\"0.8\" x1=\"70.4\" x2=\"70.4\" y1=\"0\" y2=\"84.5\"></line><line stroke=\"#e2dccd\" stroke-width=\"0.8\" x1=\"93.9\" x2=\"93.9\" y1=\"0\" y2=\"84.5\"></line><line stroke=\"#e2dccd\" stroke-width=\"0.8\" x1=\"117.3\" x2=\"117.3\" y1=\"0\" y2=\"84.5\"></line><line stroke=\"#e2dccd\" stroke-width=\"0.8\" x1=\"140.8\" x2=\"140.8\" y1=\"0\" y2=\"84.5\"></line><line stroke=\"#e2dccd\" stroke-width=\"0.8\" x1=\"164.3\" x2=\"164.3\" y1=\"0\" y2=\"84.5\"></line><line stroke=\"#e2dccd\" stroke-width=\"0.8\" x1=\"187.7\" x2=\"187.7\" y1=\"0\" y2=\"84.5\"></line><line stroke=\"#e2dccd\" stroke-width=\"0.8\" x1=\"211.2\" x2=\"211.2\" y1=\"0\" y2=\"84.5\"></line><line stroke=\"#e2dccd\" stroke-width=\"0.8\" x1=\"0\" x2=\"211.2\" y1=\"84.5\" y2=\"84.5\"></line><line stroke=\"#e2dccd\" stroke-width=\"0.8\" x1=\"0\" x2=\"211.2\" y1=\"70.4\" y2=\"70.4\"></line><line stroke=\"#e2dccd\" stroke-width=\"0.8\" x1=\"0\" x2=\"211.2\" y1=\"56.3\" y2=\"56.3\"></line><line stroke=\"#e2dccd\" stroke-width=\"0.8\" x1=\"0\" x2=\"211.2\" y1=\"42.2\" y2=\"42.2\"></line><line stroke=\"#1c2541\" stroke-width=\"1.6\" x1=\"0\" x2=\"211.2\" y1=\"28.2\" y2=\"28.2\"></line><line stroke=\"#e2dccd\" stroke-width=\"0.8\" x1=\"0\" x2=\"211.2\" y1=\"14.1\" y2=\"14.1\"></line><line stroke=\"#e2dccd\" stroke-width=\"0.8\" x1=\"0\" x2=\"211.2\" y1=\"0.0\" y2=\"0.0\"></line><text fill=\"#555\" font-family=\"Lexend\" font-size=\"6.800000000000001\" text-anchor=\"middle\" x=\"93.9\" y=\"36.2\">2</text><text fill=\"#555\" font-family=\"Lexend\" font-size=\"6.800000000000001\" text-anchor=\"middle\" x=\"140.8\" y=\"36.2\">4</text><text fill=\"#555\" font-family=\"Lexend\" font-size=\"6.800000000000001\" text-anchor=\"middle\" x=\"187.7\" y=\"36.2\">6</text><text fill=\"#555\" font-family=\"Lexend\" font-size=\"6.800000000000001\" text-anchor=\"end\" x=\"43.9\" y=\"58.7\">−2</text><path d=\"M0.0 84.5 L3.5 83.4 L7.0 82.4 L10.6 81.3 L14.1 80.3 L17.6 79.2 L21.1 78.1 L24.6 77.1 L28.2 76.0 L31.7 75.0 L35.2 73.9 L38.7 72.9 L42.2 71.8 L45.8 70.8 L49.3 69.7 L52.8 68.6 L56.3 67.6 L59.8 66.5 L63.4 65.5 L66.9 64.4 L70.4 63.4 L73.9 62.3 L77.4 61.2 L81.0 60.2 L84.5 59.1 L88.0 58.1 L91.5 57.0 L95.0 56.0 L98.6 54.9 L102.1 53.9 L105.6 52.8 L109.1 51.7 L112.6 50.7 L116.2 49.6 L119.7 48.6 L123.2 47.5 L126.7 46.5 L130.2 45.4 L133.8 44.4 L137.3 43.3 L140.8 42.2 L144.3 41.2 L147.8 40.1 L151.4 39.1 L154.9 38.0 L158.4 37.0 L161.9 35.9 L165.4 34.8 L169.0 33.8 L172.5 32.7 L176.0 31.7 L179.5 30.6 L183.0 29.6 L186.6 28.5 L190.1 27.5 L193.6 26.4 L197.1 25.3 L200.6 24.3 L204.2 23.2 L207.7 22.2 L211.2 21.1\" fill=\"none\" stroke=\"#2f4fa2\" stroke-width=\"1.92\"></path><circle cx=\"46.9\" cy=\"70.4\" fill=\"#f28a2e\" r=\"2.8800000000000003\" stroke=\"#1c2541\" stroke-width=\"1.1199999999999999\"></circle><circle cx=\"140.8\" cy=\"42.2\" fill=\"#f28a2e\" r=\"2.8800000000000003\" stroke=\"#1c2541\" stroke-width=\"1.1199999999999999\"></circle></svg>",
   "fs": 21
  },
  {
   "h": "<span style=\"font-size:13pt\">A plant is 10 cm tall<br/>and loses 2 cm each week.</span>",
   "fs": 21
  },
  {
   "h": "<span style=\"font-size:15pt\">slope 4, through (1, 3)</span>",
   "fs": 21
  },
  {
   "h": "<span style=\"font-size:15pt\">through (−2, 1) and (2, 9)</span>",
   "fs": 21
  },
  {
   "h": "<span style=\"font-size:13pt\">perpendicular to y = 2x + 1,<br/>through (4, 0)</span>",
   "fs": 21
  }
 ],
 "tan": [
  {
   "h": "y = 3x − 1",
   "fs": 28
  },
  {
   "h": "y = <span class=\"fr\"><span>1</span><span>2</span></span>x − 3",
   "fs": 28
  },
  {
   "h": "y = −2x + 10",
   "fs": 28
  },
  {
   "h": "y = 4x − 1",
   "fs": 28
  },
  {
   "h": "y = 2x + 5",
   "fs": 28
  },
  {
   "h": "y = −<span class=\"fr\"><span>1</span><span>2</span></span>x + 2",
   "fs": 28
  }
 ],
 "traps": [
  {
   "h": "y = 4x + 3",
   "fs": 28
  },
  {
   "h": "y = −2x + 8",
   "fs": 28
  }
 ],
 "how": [
  "table: b = −1 at x = 0, y goes up 3",
  "graph: crosses at −3, up 1 right 2",
  "story: start 10, rate −2",
  "3 = 4(1) + b, so b = −1",
  "m = <span class=\"fr\"><span>8</span><span>4</span></span> = 2; 9 = 2(2) + b, b = 5",
  "m = −<span class=\"fr\"><span>1</span><span>2</span></span>; 0 = −2 + b, b = 2"
 ],
 "trap_how": [
  "trap for slope 4 through (1, 3): used the 3 from the point as b",
  "trap for the perpendicular card: used the opposite but not the reciprocal (slope −2)"
 ]
};
