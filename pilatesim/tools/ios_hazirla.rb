# `npx cap add ios` sonrası: kendi AppDelegate'imiz, izinler, Apple Watch uygulaması. Kullanım: ruby tools/ios_hazirla.rb
require 'xcodeproj'; require 'fileutils'
K = File.expand_path('..', __dir__); A = "#{K}/ios/App"; E = "#{K}/ios-ek"
FileUtils.cp("#{E}/App/AppDelegate.swift", "#{A}/App/AppDelegate.swift")
sb = "#{A}/App/Base.lproj/Main.storyboard"; s = File.read(sb)
raise 'storyboard' unless s.sub!('customClass="CAPBridgeViewController" customModule="Capacitor"', 'customClass="AnaEkran" customModule="App" customModuleProvider="target"')
File.write(sb, s)
File.write("#{A}/App/App.entitlements", %(<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">\n<plist version="1.0"><dict><key>com.apple.developer.applesignin</key><array><string>Default</string></array><key>aps-environment</key><string>production</string></dict></plist>\n))
ip = "#{A}/App/Info.plist"; p = Xcodeproj::Plist.read_from_path(ip)
p.merge!('CFBundleDisplayName' => 'Pilatesim', 'CFBundleDevelopmentRegion' => 'tr', 'CFBundleLocalizations' => ['tr'], 'ITSAppUsesNonExemptEncryption' => false,
  'UISupportedInterfaceOrientations' => ['UIInterfaceOrientationPortrait'], 'UISupportedInterfaceOrientations~ipad' => %w[Portrait PortraitUpsideDown LandscapeLeft LandscapeRight].map { |x| "UIInterfaceOrientation#{x}" },
  'UIUserInterfaceStyle' => 'Light', 'UIBackgroundModes' => ['remote-notification'], 'LSApplicationQueriesSchemes' => %w[whatsapp tel],
  'GADApplicationIdentifier' => ENV['ADMOB_APP_ID'], 'NSUserTrackingUsageDescription' => 'Bu izin size daha ilgili reklamlar göstermek için kullanılır.', 'SKAdNetworkItems' => [{ 'SKAdNetworkIdentifier' => 'cstr6suwn9.skadnetwork' }])
p['NSAppTransportSecurity'] = { 'NSAllowsLocalNetworking' => true } if ENV['YEREL'] == '1'
Xcodeproj::Plist.write_to_path(p, ip)

pr = Xcodeproj::Project.open("#{A}/App.xcodeproj"); app = pr.targets.find { |t| t.name == 'App' }
v = ENV['APP_VERSION'] || '1.0'; n = ENV['BUILD_NUMBER'] || '1'
app.build_configurations.each { |c| c.build_settings.merge!('CODE_SIGN_ENTITLEMENTS' => 'App/App.entitlements', 'IPHONEOS_DEPLOYMENT_TARGET' => '15.0', 'TARGETED_DEVICE_FAMILY' => '1,2', 'MARKETING_VERSION' => v, 'CURRENT_PROJECT_VERSION' => n) }
pr.build_configurations.each { |c| c.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = '15.0' }

sd = "#{A}/PilatesimSaat"; FileUtils.mkdir_p("#{sd}/Assets.xcassets/AppIcon.appiconset")
FileUtils.cp("#{E}/Saat/Saat.swift", sd); FileUtils.cp("#{E}/PrivacyInfo.xcprivacy", sd); FileUtils.cp("#{K}/assets/icon.png", "#{sd}/Assets.xcassets/AppIcon.appiconset/icon.png")
File.write("#{sd}/Assets.xcassets/Contents.json", '{"info":{"author":"xcode","version":1}}')
File.write("#{sd}/Assets.xcassets/AppIcon.appiconset/Contents.json", '{"images":[{"filename":"icon.png","idiom":"universal","platform":"watchos","size":"1024x1024"}],"info":{"author":"xcode","version":1}}')
b = 'com.hozancelepkolu.pilatesim'
Xcodeproj::Plist.write_to_path({ 'CFBundleDevelopmentRegion' => 'tr', 'CFBundleLocalizations' => ['tr'], 'CFBundleDisplayName' => 'Pilatesim', 'CFBundleExecutable' => '$(EXECUTABLE_NAME)', 'CFBundleIdentifier' => '$(PRODUCT_BUNDLE_IDENTIFIER)', 'CFBundleInfoDictionaryVersion' => '6.0', 'CFBundleName' => '$(PRODUCT_NAME)', 'CFBundlePackageType' => 'APPL',
  'CFBundleShortVersionString' => '$(MARKETING_VERSION)', 'CFBundleVersion' => '$(CURRENT_PROJECT_VERSION)', 'WKApplication' => true, 'WKCompanionAppBundleIdentifier' => b, 'ITSAppUsesNonExemptEncryption' => false }, "#{sd}/Info.plist")
w = pr.new_target(:application, 'PilatesimSaat', :watchos, '10.0', nil, :swift); g = pr.main_group.new_group('PilatesimSaat', 'PilatesimSaat')
w.add_file_references([g.new_file('Saat.swift')]); w.add_resources([g.new_file('Assets.xcassets'), g.new_file('PrivacyInfo.xcprivacy')])
w.build_configurations.each { |c| c.build_settings.merge!('PRODUCT_BUNDLE_IDENTIFIER' => "#{b}.watchkitapp", 'PRODUCT_NAME' => 'PilatesimSaat', 'INFOPLIST_FILE' => 'PilatesimSaat/Info.plist', 'GENERATE_INFOPLIST_FILE' => 'NO', 'SDKROOT' => 'watchos', 'SUPPORTED_PLATFORMS' => 'watchos watchsimulator', 'TARGETED_DEVICE_FAMILY' => '4', 'WATCHOS_DEPLOYMENT_TARGET' => '10.0', 'SWIFT_VERSION' => '5.0', 'SKIP_INSTALL' => 'YES', 'ASSETCATALOG_COMPILER_APPICON_NAME' => 'AppIcon', 'MARKETING_VERSION' => v, 'CURRENT_PROJECT_VERSION' => n, 'CODE_SIGN_STYLE' => 'Automatic', 'LD_RUNPATH_SEARCH_PATHS' => ['$(inherited)', '@executable_path/Frameworks']) }
w.frameworks_build_phase.files.to_a.each { |f| f.remove_from_project }
app.add_dependency(w); e = app.new_copy_files_build_phase('Embed Watch Content'); e.symbol_dst_subfolder_spec = :products_directory; e.dst_path = '$(CONTENTS_FOLDER_PATH)/Watch'
f = e.add_file_reference(w.product_reference); f.settings = { 'ATTRIBUTES' => ['RemoveHeadersOnCopy'] }
pr.save; puts 'iOS projesi ve saat hedefi hazır'
