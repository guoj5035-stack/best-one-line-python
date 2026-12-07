r=[0]*68+[1]+[0]*11;[print(''.join(' █'[c]for c in r))or r.__setitem__(slice(None),[110>>(r[i-1]*4+r[i]*2+r[(i+1)%80])&1 for i in range(80)])for _ in range(84)]
