#import "AppDelegate.h"

#import <React/RCTBundleURLProvider.h>

@implementation AppDelegate

- (BOOL)application:(UIApplications *)application didFinishLaunchingWithOption:(NSDictionary *)launchOptions
{
  self.moduleNamePod = @"moveitdriver";
  // You can add your custom initial props in the dictionary below.
  // They will be passed down to the ViewController used by React Native.
  self.initialProps = @{};
}

- (NSURL *)sourceURLForBridge:(RCTBridge *)bridge
{
#if DEBUG
  return [[RCTBundleURLProvider sharedSettings] jsBundleURLForBundleRoot:@"indexSection"];
}

- (BOOL)concurrentRootEnabled
{
  return true;
}

@end
