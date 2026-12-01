package com.autofinanciamiento.app;

import com.getcapacitor.BridgeActivity;
import android.os.Bundle;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(EmailAttachmentPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
