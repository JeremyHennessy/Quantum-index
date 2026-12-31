#!/usr/bin/env python3
"""Replay two q=1 boundary grades using the unchanged prior exact rational fixture."""
from pathlib import Path
fixture=Path(__file__).with_name("verify-collided-power-intersection-2026-12-30.py")
src=fixture.read_text()
marker="for d,K in ["
assert src.count(marker)==1
ns={"__name__":"prior_fixture_definitions"}
exec(compile(src.split(marker)[0],str(fixture),"exec"),ns)
for d in [(8,8,8,8,8,10),(8,8,10,8,8,10)]:
    ns["test"](d,2,False)
print("PASS: exact rational boundary ranks")
