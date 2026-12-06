f=lambda c,z=0,i=0:f(c,z*z+c,i+1)if i<20 and abs(z)<=2 else i;print('\n'.join(''.join(' .:-=+*#%@'[min(9,f(complex(x/40-.5,y/20)))]for x in range(80))for y in range(-20,21)))
