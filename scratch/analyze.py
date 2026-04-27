import pandas as pd
import numpy as np

matches = pd.read_csv("data/match_features.csv")
shots = pd.read_csv("data/shots_features.csv")
history = pd.read_csv("data/player_history.csv")

print("1. Momentum Corr:")
print(matches[['home_form_scored', 'home_team_strength', 'is_home_win']].corr()['is_home_win'])

print("\n2. Poisson Mean Goals:")
print(matches['total_goals'].mean())

print("\n4. Shotmap: % goals inside box (< 18m)")
print("Total goals:", shots['is_goal'].sum())
print("Goals inside box:", shots[(shots['distance_to_goal'] < 18) & shots['is_goal']]['is_goal'].count())

print("\n5. Distance Conv Rate: <18m vs >18m")
print("<18:", shots[shots['distance_to_goal'] < 18]['is_goal'].mean())
print(">18:", shots[shots['distance_to_goal'] >= 18]['is_goal'].mean())

print("\n6. Big Chance Conv Rate:")
print(shots.groupby('is_big_chance')['is_goal'].mean())

print("\n7. Cazagoles Top Overperformers (G - xG):")
stats = history.groupby('web_name')[['expected_goals', 'goals_scored']].sum()
stats['diff'] = stats['goals_scored'] - stats['expected_goals']
print(stats.sort_values('diff', ascending=False).head(3))

print("\n9. Body Type:")
print("Right:", shots[shots['is_right_foot']==1]['is_goal'].sum())
print("Left:", shots[shots['is_left_foot']==1]['is_goal'].sum())
print("Head:", shots[shots['is_header']==1]['is_goal'].sum())
