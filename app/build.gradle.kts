plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}
android {
    namespace = "com.example.wildride"
    compileSdk = 35
    defaultConfig {
        applicationId = "com.example.wildride"
        minSdk = 26
        targetSdk = 35
        versionCode = 1
        versionName = "1.0"
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}
kotlin { compilerOptions { jvmTarget.set(org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17) } }

// Downloads the 3D library once, so the finished APK works offline
val fetchThree = tasks.register("fetchThree") {
    val target = file("src/main/assets/three.min.js")
    onlyIf { !target.exists() }
    doLast {
        val temp = file("src/main/assets/three.tmp")
        uri("https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js").toURL().openStream().use { input ->
            temp.outputStream().use { input.copyTo(it) }
        }
        temp.renameTo(target)
    }
}
tasks.named("preBuild") { dependsOn(fetchThree) }
