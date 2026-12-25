package com.midweekschedule.app;

import android.content.ClipData;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import androidx.core.content.FileProvider;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStream;

/**
 * An Android WebView ignores file downloads. This saves a PNG to the phone's gallery
 * (Pictures/Midweek Schedule). Android 8 and 9 would need a storage permission for that,
 * so there it opens the share screen instead.
 */
@CapacitorPlugin(name = "SaveImage")
public class SaveImagePlugin extends Plugin {

    @PluginMethod
    public void savePng(PluginCall call) {
        String name = call.getString("name", "Midweek.png").replaceAll("[\\\\/:*?\"<>|]", "_");
        String data = call.getString("data");
        if (data == null) {
            call.reject("No image");
            return;
        }
        try {
            byte[] png = Base64.decode(data, Base64.DEFAULT);
            boolean toGallery = Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q;
            if (toGallery) saveToGallery(name, png);
            else share(name, png);
            call.resolve(new JSObject().put("saved", toGallery));
        } catch (Exception e) {
            call.reject("Could not save the image: " + e.getMessage(), e);
        }
    }

    private void saveToGallery(String name, byte[] png) throws IOException {
        ContentResolver resolver = getContext().getContentResolver();
        ContentValues values = new ContentValues();
        values.put(MediaStore.MediaColumns.DISPLAY_NAME, name);
        values.put(MediaStore.MediaColumns.MIME_TYPE, "image/png");
        values.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/Midweek Schedule");
        Uri uri = resolver.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, values);
        if (uri == null) throw new IOException("no storage");
        try (OutputStream out = resolver.openOutputStream(uri)) {
            if (out == null) throw new IOException("no storage");
            out.write(png);
        } catch (IOException e) {
            resolver.delete(uri, null, null); // leave no empty picture behind
            throw e;
        }
    }

    private void share(String name, byte[] png) throws IOException {
        File file = new File(getContext().getCacheDir(), name);
        try (FileOutputStream out = new FileOutputStream(file)) {
            out.write(png);
        }
        Uri uri = FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", file);
        Intent send = new Intent(Intent.ACTION_SEND)
            .setType("image/png")
            .putExtra(Intent.EXTRA_STREAM, uri)
            .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        send.setClipData(ClipData.newRawUri(name, uri));
        getActivity().startActivity(Intent.createChooser(send, name));
    }
}
