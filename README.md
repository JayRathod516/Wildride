Wild Road Rider
A 3D open-world motorbike game for Android, set in nature. Ride a winding main road, visit three villages, or go off-road through forest, desert and sunflower fields.
Features
Open world with hills, mountains, lakes and landmarks
Three villages: Pine, Hill and Sunflower
Accelerate, brake, steer and reverse
Day and night cycle
Two camera views and a mini map
Deer, bird flocks and hot air balloons
Synthesized engine, wind and nature sounds
Techniques
Perlin noise terrain, spline roads, inverse kinematics and skinned rigging, splat mapping, water reflection and refraction, Poisson scatter, wind shader, sky scattering, volumetric-style clouds, chunk streaming, instancing, LOD, grid navigation for deer and boids for birds.
Tech stack
Part	Technology
App	Kotlin and Java
Layout and icons	XML
3D game	JavaScript with Three.js r128, in an Android WebView
Project structure
```
app/src/main/
  assets/game.js                 game logic and graphics
  java/com/example/wildride/     MainActivity.kt, GameView.java
  res/layout/activity_main.xml   on-screen controls
  res/drawable/                  button icons
  AndroidManifest.xml
```
Requirements
Android Studio with Android SDK 36
Minimum Android 8.0 (API 26), target SDK 36
Internet for the first build, which downloads Gradle, plugins and Three.js
Build and run
Open the `WildRide` folder in Android Studio.
Wait for Gradle sync to finish.
Connect a phone with USB debugging enabled and press Run.
For a release bundle, set your own `applicationId` in `app/build.gradle.kts`, then choose Build > Generate Signed App Bundle or APK. Never share or commit your keystore or passwords.
Controls
Control	Action
Left and right arrows	Steer
Double up arrow	Accelerate
Square	Brake
Double down arrow	Reverse
Top buttons	Reset to road, camera, sound, time of day
Limitations
Graphics use lightweight approximations suited to phones.
Performance depends on the device.
Deer can pass through trees and rocks.
Version
1.0 (version code 1)
