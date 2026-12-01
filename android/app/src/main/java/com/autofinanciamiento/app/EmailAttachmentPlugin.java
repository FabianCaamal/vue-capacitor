package com.autofinanciamiento.app;

import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.net.Uri;
import androidx.core.content.FileProvider;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.IOException;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.Set;

@CapacitorPlugin(name = "EmailAttachment")
public class EmailAttachmentPlugin extends Plugin {
    @PluginMethod
    public void open(PluginCall call) {
        String path = call.getString("uri");
        String mimeType = call.getString("mimeType");
        String subject = call.getString("subject");
        if (path == null || mimeType == null || subject == null) {
            call.reject("No se pudo preparar el documento para enviar.");
            return;
        }

        try {
            Uri fileUri = Uri.parse(path);
            if (!"file".equals(fileUri.getScheme()) || fileUri.getPath() == null) {
                call.reject("El archivo para compartir no es válido.");
                return;
            }
            File cache = getContext().getCacheDir().getCanonicalFile();
            File file = new File(fileUri.getPath()).getCanonicalFile();
            if (!file.isFile() || !file.getPath().startsWith(cache.getPath() + File.separator)) {
                call.reject("El archivo para compartir no está disponible.");
                return;
            }

            Uri attachment = FileProvider.getUriForFile(
                getContext(), getContext().getPackageName() + ".fileprovider", file
            );
            Intent send = new Intent(Intent.ACTION_SEND)
                .setType(mimeType)
                .putExtra(Intent.EXTRA_SUBJECT, subject)
                .putExtra(Intent.EXTRA_STREAM, attachment)
                .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            send.setClipData(ClipData.newRawUri("attachment", attachment));

            PackageManager manager = getContext().getPackageManager();
            Intent mailto = new Intent(Intent.ACTION_SENDTO, Uri.parse("mailto:"));
            Set<String> emailPackages = new HashSet<>();
            for (ResolveInfo app : manager.queryIntentActivities(mailto, 0)) {
                emailPackages.add(app.activityInfo.packageName);
            }

            ArrayList<Intent> targets = new ArrayList<>();
            Set<String> addedPackages = new HashSet<>();
            for (ResolveInfo app : manager.queryIntentActivities(send, 0)) {
                String packageName = app.activityInfo.packageName;
                if (emailPackages.contains(packageName) && addedPackages.add(packageName)) {
                    targets.add(new Intent(send).setClassName(packageName, app.activityInfo.name));
                }
            }
            if (targets.isEmpty()) {
                call.reject("No hay aplicaciones de correo disponibles para adjuntar el documento.");
                return;
            }
            Intent chooser = Intent.createChooser(targets.remove(0), "Enviar por correo");
            chooser.putExtra(Intent.EXTRA_INITIAL_INTENTS, targets.toArray(new Intent[0]));
            getActivity().startActivity(chooser);
            call.resolve();
        } catch (IOException | IllegalArgumentException | SecurityException | ActivityNotFoundException error) {
            call.reject("No se pudo abrir una aplicación de correo.", error);
        }
    }
}
