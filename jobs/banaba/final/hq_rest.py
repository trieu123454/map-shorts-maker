from hq_main import *
import sys
choice=sys.argv[1]
factor=4/3 if choice=='C' else 1
section('hqIsland'+choice,1761,2487,factor=factor)
section('hqEnd'+choice,3267,5220,factor=factor)
