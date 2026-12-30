package com.example.wildride

import android.annotation.SuppressLint
import android.app.Activity
import android.os.Build
import android.os.Bundle
import android.view.MotionEvent
import android.view.View
import android.view.WindowInsets
import android.view.WindowInsetsController
import android.view.WindowManager

class MainActivity : Activity() {
    private lateinit var game: GameView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        setContentView(R.layout.activity_main)
        game = findViewById(R.id.game)

        hold(R.id.left, "L")
        hold(R.id.right, "R")
        hold(R.id.gas, "G")
        hold(R.id.brake, "B")
        hold(R.id.reverse, "V")

        tap(R.id.reset, "reset")
        tap(R.id.camera, "view")
        tap(R.id.sound, "sound")
        tap(R.id.time, "time")
    }

    /** A driving button stays active while a finger is on it. */
    @SuppressLint("ClickableViewAccessibility")
    private fun hold(id: Int, key: String) {
        findViewById<View>(id).setOnTouchListener { v, e ->
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> {
                    v.isPressed = true
                    game.run("if(window.startAudio)startAudio();if(window.key)key.$key=1;")
                }
                MotionEvent.ACTION_UP -> {
                    v.isPressed = false
                    v.performClick()
                    game.run("if(window.key)key.$key=0;")
                }
                MotionEvent.ACTION_CANCEL -> {
                    v.isPressed = false
                    game.run("if(window.key)key.$key=0;")
                }
            }
            true
        }
    }

    private fun tap(id: Int, element: String) {
        findViewById<View>(id).setOnClickListener {
            game.run("document.getElementById('$element')?.click()")
        }
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (hasFocus) {
            hideSystemUi()
        }
    }

    private fun hideSystemUi() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            window.insetsController?.let { controller ->
                controller.hide(WindowInsets.Type.systemBars())
                controller.systemBarsBehavior =
                    WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
            }
        } else {
            @Suppress("DEPRECATION")
            window.decorView.systemUiVisibility = (
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                    or View.SYSTEM_UI_FLAG_FULLSCREEN
                    or View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                    or View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                    or View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                    or View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
            )
        }
    }

    override fun onPause() {
        if (::game.isInitialized) game.onPause()
        super.onPause()
    }

    override fun onResume() {
        super.onResume()
        if (::game.isInitialized) game.onResume()
    }

    override fun onDestroy() {
        if (::game.isInitialized) game.destroy()
        super.onDestroy()
    }
}
