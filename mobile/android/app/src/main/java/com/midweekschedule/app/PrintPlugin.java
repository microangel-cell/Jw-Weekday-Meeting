package com.midweekschedule.app;

import android.content.Context;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintManager;
import android.webkit.WebView;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * window.print() does nothing in an Android WebView. This opens Android's print screen
 * (printers and "Save as PDF") for the page, using its print CSS and the chosen paper size.
 */
@CapacitorPlugin(name = "Print")
public class PrintPlugin extends Plugin {

    @PluginMethod
    public void printPage(PluginCall call) {
        String name = call.getString("name", "Schedule");
        double widthMm = call.getDouble("widthMm", 210.0);
        double heightMm = call.getDouble("heightMm", 297.0);

        getActivity().runOnUiThread(() -> {
            try {
                WebView webView = getBridge().getWebView();
                PrintManager printManager = (PrintManager) getActivity().getSystemService(Context.PRINT_SERVICE);
                PrintDocumentAdapter adapter = webView.createPrintDocumentAdapter(name);

                int wMils = (int) Math.round(widthMm / 25.4 * 1000);
                int hMils = (int) Math.round(heightMm / 25.4 * 1000);
                PrintAttributes.MediaSize size = new PrintAttributes.MediaSize(
                    "schedule_" + wMils + "x" + hMils, "Schedule paper",
                    Math.min(wMils, hMils), Math.max(wMils, hMils));
                if (wMils > hMils) size = size.asLandscape();

                PrintAttributes attrs = new PrintAttributes.Builder()
                    .setMediaSize(size)
                    .setMinMargins(PrintAttributes.Margins.NO_MARGINS)
                    .build();

                printManager.print(name, adapter, attrs);
                call.resolve();
            } catch (Exception e) {
                call.reject("Could not open printing: " + e.getMessage(), e);
            }
        });
    }
}
