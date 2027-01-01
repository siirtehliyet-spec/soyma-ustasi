# `npx cap add ios` sonrasi ayarlar. Kullanim: OYUN=berber|park|forest|dolmus ruby oyun/ios.rb
require 'xcodeproj'
O = ENV.fetch('OYUN'); A = "#{O}/ios/App"; b = O == 'berber'; f = O == 'forest'; d = O == 'dolmus'
ip = "#{A}/App/Info.plist"; p = Xcodeproj::Plist.read_from_path(ip)
yon = b || f ? ['UIInterfaceOrientationPortrait'] : %w[UIInterfaceOrientationLandscapeRight UIInterfaceOrientationLandscapeLeft]
p.merge!('CFBundleDisplayName' => d ? 'Dolmuş Ustası' : f ? 'Forest Runner' : b ? 'Berber Ustası' : 'Park Ustası', 'CFBundleDevelopmentRegion' => f ? 'en' : 'tr', 'CFBundleLocalizations' => f ? %w[en tr] : ['tr'], 'ITSAppUsesNonExemptEncryption' => false,
  'UISupportedInterfaceOrientations' => yon, 'UIRequiresFullScreen' => true, 'UIStatusBarHidden' => true, 'UIViewControllerBasedStatusBarAppearance' => false,
  'GADApplicationIdentifier' => ENV.fetch('ADMOB_APP_ID'), 'NSUserTrackingUsageDescription' => f ? 'This identifier is used to show you more relevant ads.' : 'Bu tanımlayıcı, sana daha uygun reklamlar göstermek için kullanılır.',
  'NSPhotoLibraryAddUsageDescription' => b ? 'Paylaştığın tıraş kartını fotoğraflarına kaydedebilmen için kullanılır.' : 'Sertifikanı fotoğraflarına kaydedebilmen için kullanılır.',
  'SKAdNetworkItems' => %w[cstr6suwn9 4fzdc2evr5 2fnua5tdw4 ydx93a7ass p78axxw29g v72qych5uu ludvb6z3bs cp8zw746q7 3sh42y64q3 c6k4g5qg8m s39g8k73mm 3qy4746246 hs6bdukanm mlmmfzh3r3 v4nxqhlyqp wzmmz9fp6w su67r6k2v3 yclnxrl5pm t38b2kh725 7ug5zh24hu gta9lk7p23 vutu7akeur y5ghdn5j9k v9wttpbfk9 n38lu8286q 47vhws6wlr kbd757ywx3 9t245vhmpl a2p9lx4jpn 22mmun2rn5 44jx6755aq k674qkevps 4468km3ulz 2u9pt9hc89 8s468mfl3y klf5c3l5u5 ppxm28t8ap kbmxgpxpgc uw77j35x4d 578prtvx9j 4dzt52r2t5 tl55sbb4fm c3frkrj4fj e5fvkxwrpn 8c4e2ghe7u 3rd42ekr43 97r2b46745 3qcr597p9d].map { |x| { 'SKAdNetworkIdentifier' => "#{x}.skadnetwork" } })
b ? p.delete('UISupportedInterfaceOrientations~ipad') : p['UISupportedInterfaceOrientations~ipad'] = yon
p.delete('NSPhotoLibraryAddUsageDescription') if f || d
Xcodeproj::Plist.write_to_path(p, ip)
File.write("#{A}/App/PrivacyInfo.xcprivacy", %(<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">\n<plist version="1.0"><dict><key>NSPrivacyTracking</key><false/><key>NSPrivacyTrackingDomains</key><array/><key>NSPrivacyCollectedDataTypes</key><array/><key>NSPrivacyAccessedAPITypes</key><array><dict><key>NSPrivacyAccessedAPIType</key><string>NSPrivacyAccessedAPICategoryFileTimestamp</string><key>NSPrivacyAccessedAPITypeReasons</key><array><string>C617.1</string></array></dict><dict><key>NSPrivacyAccessedAPIType</key><string>NSPrivacyAccessedAPICategoryUserDefaults</string><key>NSPrivacyAccessedAPITypeReasons</key><array><string>CA92.1</string></array></dict></array></dict></plist>\n))
pr = Xcodeproj::Project.open("#{A}/App.xcodeproj"); t = pr.targets.find { |x| x.name == 'App' }
g = pr.main_group.children.find { |x| x.display_name == 'App' }; t.add_resources([g.new_file('PrivacyInfo.xcprivacy')])
if f
  { 'en' => 'This identifier is used to show you more relevant ads.', 'tr' => 'Bu tanımlayıcı, sana daha uygun reklamlar göstermek için kullanılır.' }.each { |l, m| d = "#{A}/App/#{l}.lproj"; Dir.mkdir(d) unless Dir.exist?(d); File.write("#{d}/InfoPlist.strings", %("NSUserTrackingUsageDescription" = "#{m}";\n)) }
  pr.root_object.known_regions |= %w[en tr]; v = g.new_variant_group('InfoPlist.strings'); %w[en tr].each { |l| v.new_file("#{l}.lproj/InfoPlist.strings").name = l }; t.add_resources([v])
end
t.build_configurations.each { |c| c.build_settings.merge!('IPHONEOS_DEPLOYMENT_TARGET' => '15.0', 'TARGETED_DEVICE_FAMILY' => b ? '1' : '1,2', 'MARKETING_VERSION' => ENV.fetch('APP_VERSION'), 'CURRENT_PROJECT_VERSION' => ENV.fetch('BUILD_NUMBER')) }
pr.build_configurations.each { |c| c.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = '15.0' }
pr.save; puts 'proje hazir'
