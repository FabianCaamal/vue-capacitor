.PHONY: build sync-android sync-ios sync android ios

build:
	pnpm build

sync-android: build
	pnpm cap sync android

sync-ios: build
	pnpm cap sync ios

sync: build
	pnpm cap sync android
	pnpm cap sync ios

android: sync-android
	pnpm cap open android

ios: sync-ios
	pnpm cap open ios

update-assets:
	pnpm exec capacitor-assets generate --android --ios