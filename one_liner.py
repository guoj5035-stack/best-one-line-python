p=' .:-=+*#%@';print('\n'.join(''.join(p[max(0,min(9,int(((1-(x/22)**2-(y/11)**2)**.5*.75-x/22*.35-y/11*.2+.35)*9)))]if(x/22)**2+(y/11)**2<=1 else' 'for x in range(-22,23))for y in range(-11,12)))
