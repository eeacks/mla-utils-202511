const fs = require('fs');

const str = `==========================================================================
Looking for Persistence access in whole Udon...

[All/PlayerGroup/PlayerManager [2]] (7 times)
-------------[reads]------------
| 0x00000294 JobInfo (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x000002C4 JobInfo (VRCSDK3PersistencePlayerData.__GetString__VRCSDKBaseVRCPlayerApi_SystemString__SystemString)
| 0x000013B0 usingCollection (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x000013E0 usingCollectionLevel (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00001410 usingCollection (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x00001430 usingCollectionLevel (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
---------------------------------
[All/PlayerJoinedManager/Daily/DailyUI] (7 times)
-------------[reads]------------
| 0x000006C0 Quest4 (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x000015B4  (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)  // "Quest%d" concating a index
| 0x000018A4  (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x0000193C  (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/DefeatTheGolem] (6 times)
-------------[reads]------------
| 0x00000928 M1_Dead (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 M1_Dead (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/ExtraEXP] (6 times)
-------------[reads]------------
| 0x00000928 VIPEXP (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 VIPEXP (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/AttackerLevel] (6 times)
-------------[reads]------------
| 0x00000928 ATTACKER_EXP (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 ATTACKER_EXP (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/MachineKiller] (6 times)
-------------[reads]------------
| 0x00000928 MachineKiller (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 MachineKiller (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/DefeatTheMissileLauncher] (6 times)
-------------[reads]------------
| 0x00000928 M16_Dead (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 M16_Dead (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/JumpScare] (6 times)
-------------[reads]------------
| 0x00000928 JumpScare (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 JumpScare (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Benevolence] (6 times)
-------------[reads]------------
| 0x00000928 HealTime (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 HealTime (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Cat's Grave] (6 times)
-------------[reads]------------
| 0x00000928 W_Mili (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 W_Mili (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/DefeatTheGhostMage] (6 times)
-------------[reads]------------
| 0x00000928 M7_Dead (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 M7_Dead (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Sweatshop] (6 times)
-------------[reads]------------
| 0x00000928 S9_E (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 S9_E (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerItem/EffectGroup] (1 times)
-------------[reads]------------
| 0x00000028 JobInfo (VRCSDK3PersistencePlayerData.__GetString__VRCSDKBaseVRCPlayerApi_SystemString__SystemString)
---------------------------------
[All/PlayerJoinedManager/Job/JobUI/Image/ATTACKER_UI/WeaponGroup/Viewport/Content/WeaponSet/Soul Stone 4] (2 times)
-------------[reads]------------
| 0x00001594 Language (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x000016C4 Language (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/BreakToughness] (6 times)
-------------[reads]------------
| 0x00000928 BreakToughness (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 BreakToughness (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Stone Ancient Hall] (6 times)
-------------[reads]------------
| 0x00000928 S2_E (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 S2_E (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Block Promenade ] (6 times)
-------------[reads]------------
| 0x00000928 S15_E (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 S15_E (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Haunted Graveyard] (6 times)
-------------[reads]------------
| 0x00000928 S16_E (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 S16_E (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Asphyxia] (6 times)
-------------[reads]------------
| 0x00000928 Asphyxia (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 Asphyxia (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/BreakFog] (6 times)
-------------[reads]------------
| 0x00000928 BreakFog (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 BreakFog (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/DefeatTheOrcHero] (6 times)
-------------[reads]------------
| 0x00000928 M5_Dead (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 M5_Dead (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/There's a mole] (6 times)
-------------[reads]------------
| 0x00000928 TAMole (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 TAMole (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Rough Village] (6 times)
-------------[reads]------------
| 0x00000928 S3_E (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 S3_E (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/LoneHero] (6 times)
-------------[reads]------------
| 0x00000928 LoneHero (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 LoneHero (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Misty Labyrinth] (6 times)
-------------[reads]------------
| 0x00000928 S4_E (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 S4_E (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/BearEverything] (6 times)
-------------[reads]------------
| 0x00000928 GetHit (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 GetHit (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/ParryVenerable] (6 times)
-------------[reads]------------
| 0x00000928 Parry (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 Parry (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Red Blue Town] (6 times)
-------------[reads]------------
| 0x00000928 S13_E (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 S13_E (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Sword in the Snow] (6 times)
-------------[reads]------------
| 0x00000928 HolySwordBox (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 HolySwordBox (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Treasure Chest] (6 times)
-------------[reads]------------
| 0x00000928 DotGift (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 DotGift (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/DefeatTheSoldier] (6 times)
-------------[reads]------------
| 0x00000928 M9_Dead (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 M9_Dead (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/DefeatTheGhost] (6 times)
-------------[reads]------------
| 0x00000928 M4_Dead (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 M4_Dead (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Blackstone Cave] (6 times)
-------------[reads]------------
| 0x00000928 S10_E (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 S10_E (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Targeted] (6 times)
-------------[reads]------------
| 0x00000928 Targeted (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 Targeted (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Shadow Throne] (6 times)
-------------[reads]------------
| 0x00000928 S6_E (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 S6_E (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/DeadTime] (6 times)
-------------[reads]------------
| 0x00000928 DeadTime (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 DeadTime (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/DefeatTheCactus] (6 times)
-------------[reads]------------
| 0x00000928 M15_Dead (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 M15_Dead (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/GuardLevel] (6 times)
-------------[reads]------------
| 0x00000928 GUARD_EXP (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 GUARD_EXP (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/VIP] (6 times)
-------------[reads]------------
| 0x00000928 VIP (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 VIP (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Yummy] (6 times)
-------------[reads]------------
| 0x00000928 Eaten (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 Eaten (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Job/JobUI] (48 times)
-------------[reads]------------
| 0x00000CD4 Date (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000D04 Date (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x000011D8 DaMon (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00001208 DaMon (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x000012C8 SkillUnlockInfo (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x000012F8 SkillUnlockInfo (VRCSDK3PersistencePlayerData.__GetString__VRCSDKBaseVRCPlayerApi_SystemString__SystemString)
| 0x00001318 PrNee (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00001348 PrNee (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x00001388 PrTeEx (VRCSDK3PersistencePlayerData.__GetFloat__VRCSDKBaseVRCPlayerApi_SystemString__SystemSingle)
| 0x00001538 JobInfo (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00001568 JobInfo (VRCSDK3PersistencePlayerData.__GetString__VRCSDKBaseVRCPlayerApi_SystemString__SystemString)
| 0x00001630 JobInfo_GUARD (VRCSDK3PersistencePlayerData.__GetString__VRCSDKBaseVRCPlayerApi_SystemString__SystemString)
| 0x00001774 JobInfo_HEALER (VRCSDK3PersistencePlayerData.__GetString__VRCSDKBaseVRCPlayerApi_SystemString__SystemString)
| 0x000018B8 JobInfo_ATTACKER (VRCSDK3PersistencePlayerData.__GetString__VRCSDKBaseVRCPlayerApi_SystemString__SystemString)
| 0x00001A0C Language (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00001A4C Language (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x00001E14 GameVersion (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00001E54 FinalJudgment (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00001EAC GUARD_EXP (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00001F18 HEALER_EXP (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00001F84 ATTACKER_EXP (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x0000207C GameVersion (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x000020DC FinalJudgment (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x0000213C GUARD_EXP (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x0000219C HEALER_EXP (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x000021FC ATTACKER_EXP (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x0000225C PlayedTime (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x000022BC Vers (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00002ED8 GUARD_EXP (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00002F08 GUARD_EXP (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x00003490 HEALER_EXP (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x000034C0 HEALER_EXP (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x00003A48 ATTACKER_EXP (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00003A78 ATTACKER_EXP (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x0000406C CheckSaved (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x000040CC CheckSaved (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00000DDC Quest0 (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00000DF4 Quest1 (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00000E0C Quest2 (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00000E24 Quest3 (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00000E3C Quest4 (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00000E54 DaMon (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00000E6C SkillUnlockInfo (VRCSDK3PersistencePlayerData.__SetString__SystemString_SystemString__SystemVoid)
| 0x00000E84 PrNee (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00000E9C PrTeEx (VRCSDK3PersistencePlayerData.__SetFloat__SystemString_SystemSingle__SystemVoid)
| 0x00000EFC Date (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00001CC8 Language (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x0000210C FinalJudgment (VRCSDK3PersistencePlayerData.__SetLong__SystemString_SystemInt64__SystemVoid)
| 0x0000216C GUARD_EXP (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x000021CC HEALER_EXP (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x0000222C ATTACKER_EXP (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x0000228C PlayedTime (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x0000232C Vers (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002344 GameVersion (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CA0 SkillUnlockInfo (VRCSDK3PersistencePlayerData.__SetString__SystemString_SystemString__SystemVoid)
| 0x0000BE24 JobInfo (VRCSDK3PersistencePlayerData.__SetString__SystemString_SystemString__SystemVoid)
| 0x0000BE3C JobInfo_GUARD (VRCSDK3PersistencePlayerData.__SetString__SystemString_SystemString__SystemVoid)
| 0x0000BE54 JobInfo_HEALER (VRCSDK3PersistencePlayerData.__SetString__SystemString_SystemString__SystemVoid)
| 0x0000BE6C JobInfo_ATTACKER (VRCSDK3PersistencePlayerData.__SetString__SystemString_SystemString__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/WinTIme] (6 times)
-------------[reads]------------
| 0x00000928 WinTime (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 WinTime (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Drown] (6 times)
-------------[reads]------------
| 0x00000928 Drown (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 Drown (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Jump Paradise] (6 times)
-------------[reads]------------
| 0x00000928 S7_E (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 S7_E (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Setting/SettingUI] (16 times)
-------------[reads]------------
| 0x00000BF4 DamageT (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000C24 DamageT (VRCSDK3PersistencePlayerData.__GetBool__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000CE0 FullEF (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000D10 FullEF (VRCSDK3PersistencePlayerData.__GetBool__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000DCC Rocker (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000DFC Rocker (VRCSDK3PersistencePlayerData.__GetBool__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000EB8 RightHandM (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000EE8 RightHandM (VRCSDK3PersistencePlayerData.__GetBool__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000FA4 QuickA (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000FD4 QuickA (VRCSDK3PersistencePlayerData.__GetBool__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00001090 OBGM (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x000010C0 OBGM (VRCSDK3PersistencePlayerData.__GetBool__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00001194 OVRChange (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x000011C4 OVRChange (VRCSDK3PersistencePlayerData.__GetBool__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00001280 OCrosshair (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x000012B0 OCrosshair (VRCSDK3PersistencePlayerData.__GetBool__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
-------------[writes]------------
| 0x0000009C DamageT (VRCSDK3PersistencePlayerData.__SetBool__SystemString_SystemBoolean__SystemVoid)
| 0x00000140 DamageT (VRCSDK3PersistencePlayerData.__SetBool__SystemString_SystemBoolean__SystemVoid)
| 0x00000208 FullEF (VRCSDK3PersistencePlayerData.__SetBool__SystemString_SystemBoolean__SystemVoid)
| 0x000002AC FullEF (VRCSDK3PersistencePlayerData.__SetBool__SystemString_SystemBoolean__SystemVoid)
| 0x00000374 Rocker (VRCSDK3PersistencePlayerData.__SetBool__SystemString_SystemBoolean__SystemVoid)
| 0x00000418 Rocker (VRCSDK3PersistencePlayerData.__SetBool__SystemString_SystemBoolean__SystemVoid)
| 0x000004E0 RightHandM (VRCSDK3PersistencePlayerData.__SetBool__SystemString_SystemBoolean__SystemVoid)
| 0x00000584 RightHandM (VRCSDK3PersistencePlayerData.__SetBool__SystemString_SystemBoolean__SystemVoid)
| 0x0000064C QuickA (VRCSDK3PersistencePlayerData.__SetBool__SystemString_SystemBoolean__SystemVoid)
| 0x000006F0 QuickA (VRCSDK3PersistencePlayerData.__SetBool__SystemString_SystemBoolean__SystemVoid)
| 0x000007B8 OBGM (VRCSDK3PersistencePlayerData.__SetBool__SystemString_SystemBoolean__SystemVoid)
| 0x00000874 OBGM (VRCSDK3PersistencePlayerData.__SetBool__SystemString_SystemBoolean__SystemVoid)
| 0x00000954 OVRChange (VRCSDK3PersistencePlayerData.__SetBool__SystemString_SystemBoolean__SystemVoid)
| 0x000009F8 OVRChange (VRCSDK3PersistencePlayerData.__SetBool__SystemString_SystemBoolean__SystemVoid)
| 0x00000AC0 OCrosshair (VRCSDK3PersistencePlayerData.__SetBool__SystemString_SystemBoolean__SystemVoid)
| 0x00000B64 OCrosshair (VRCSDK3PersistencePlayerData.__SetBool__SystemString_SystemBoolean__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Ice Dragon Canyon] (6 times)
-------------[reads]------------
| 0x00000928 S17_E (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 S17_E (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Despise] (6 times)
-------------[reads]------------
| 0x00000928 Despise (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 Despise (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/DefeatThePighead] (6 times)
-------------[reads]------------
| 0x00000928 M3_Dead (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 M3_Dead (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/HealerLevel] (6 times)
-------------[reads]------------
| 0x00000928 HEALER_EXP (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 HEALER_EXP (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Marsh Gas Explosion] (6 times)
-------------[reads]------------
| 0x00000928 MGEXPL (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 MGEXPL (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/FallingRocks] (6 times)
-------------[reads]------------
| 0x00000928 FallingRocks (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 FallingRocks (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/DefeatTheBear] (6 times)
-------------[reads]------------
| 0x00000928 M17_Dead (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 M17_Dead (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Lost Mine Shaft] (6 times)
-------------[reads]------------
| 0x00000928 S12_E (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 S12_E (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/BreakQuadruple] (6 times)
-------------[reads]------------
| 0x00000928 BreakQuadruple (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 BreakQuadruple (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/BreakTwins] (6 times)
-------------[reads]------------
| 0x00000928 BreakTwins (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 BreakTwins (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/PlayedTime] (6 times)
-------------[reads]------------
| 0x00000928 PlayedTime (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 PlayedTime (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/DefeatTheMoonWoof] (6 times)
-------------[reads]------------
| 0x00000928 M13_Dead (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 M13_Dead (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/TotalMoney] (6 times)
-------------[reads]------------
| 0x00000928 TotalGold (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 TotalGold (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerItem] (21 times)
-------------[reads]------------
| 0x0000073C PhantomBlood (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x0000076C PhantomBlood (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x000007E0 SpeedSlash (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000810 SpeedSlash (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x00000884 Rich (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x000008B4 Rich (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x00000928 Relief (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 Relief (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x000009CC FinalJudgment (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00008B38 GUARD_EXP (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x00008C70 HEALER_EXP (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x00008DA8 ATTACKER_EXP (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x00008EAC PlayedTime (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x0000910C FinalJudgment (VRCSDK3PersistencePlayerData.__GetLong__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt64)
| 0x000092D8 GUARD_EXP (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x00009410 HEALER_EXP (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x00009548 ATTACKER_EXP (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x0000964C PlayedTime (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x0000C6C8  (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00000BD4 PhantomBlood (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00000BEC SpeedSlash (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00000C04 Rich (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00000C1C Relief (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00001030 CheckSaved (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00009054 FinalJudgment (VRCSDK3PersistencePlayerData.__SetLong__SystemString_SystemInt64__SystemVoid)
| 0x0000C700  (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Cube Courtyard] (6 times)
-------------[reads]------------
| 0x00000928 S1_E (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 S1_E (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Magic mechanism] (6 times)
-------------[reads]------------
| 0x00000928 HolyWandBox (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 HolyWandBox (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/DefeatTheRabbit] (6 times)
-------------[reads]------------
| 0x00000928 M18_Dead (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 M18_Dead (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Scorching Corridor] (6 times)
-------------[reads]------------
| 0x00000928 S8_E (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 S8_E (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Mentor] (6 times)
-------------[reads]------------
| 0x00000928 Mentor (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 Mentor (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/DefeatTheLava] (6 times)
-------------[reads]------------
| 0x00000928 M12_Dead (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 M12_Dead (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerGroup/PlayerManager] (7 times)
-------------[reads]------------
| 0x00000294 JobInfo (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x000002C4 JobInfo (VRCSDK3PersistencePlayerData.__GetString__VRCSDKBaseVRCPlayerApi_SystemString__SystemString)
| 0x000013B0 usingCollection (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x000013E0 usingCollectionLevel (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00001410 usingCollection (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
| 0x00001430 usingCollectionLevel (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/BreakRage] (6 times)
-------------[reads]------------
| 0x00000928 BreakRage (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 BreakRage (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/DefeatTheMushroom] (6 times)
-------------[reads]------------
| 0x00000928 M6_Dead (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 M6_Dead (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/TotalQuest] (6 times)
-------------[reads]------------
| 0x00000928 TotalQuest (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 TotalQuest (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/SurviveTime] (6 times)
-------------[reads]------------
| 0x00000928 SurviveTime (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 SurviveTime (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/DefeatTheFlyingBeetle] (6 times)
-------------[reads]------------
| 0x00000928 M8_Dead (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 M8_Dead (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/ShareBox] (6 times)
-------------[reads]------------
| 0x00000928 ShareBox (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 ShareBox (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Red Wind Street] (6 times)
-------------[reads]------------
| 0x00000928 S14_E (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 S14_E (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/DanceRoom] (6 times)
-------------[reads]------------
| 0x00000928 S18_E (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 S18_E (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Black Wind Tower] (6 times)
-------------[reads]------------
| 0x00000928 S5_E (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 S5_E (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Collect/CollectUI/Image/Scroll View/Viewport/Content/ItemGroup/Midnight Liquor Street] (6 times)
-------------[reads]------------
| 0x00000928 S11_E (VRCSDK3PersistencePlayerData.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean)
| 0x00000958 S11_E (VRCSDK3PersistencePlayerData.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32)
-------------[writes]------------
| 0x00002CA4 usingCollection (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x00002CBC usingCollectionLevel (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
---------------------------------
[All/PlayerJoinedManager/Shop/ShopUI/Image/Scroll View/Viewport/Content/ItemGroup/Prayer Skill] (2 times)
-------------[writes]------------
| 0x000005E0 PrNee (VRCSDK3PersistencePlayerData.__SetInt__SystemString_SystemInt32__SystemVoid)
| 0x000005F8 PrTeEx (VRCSDK3PersistencePlayerData.__SetFloat__SystemString_SystemSingle__SystemVoid)
---------------------------------
==========================================================================
[0] Quest0
[1] Quest1
[2] Quest2
[3] Quest3
[4] Quest4
[5] DaMon
[6] SkillUnlockInfo
[7] PrNee
[8] PrTeEx
[9] Date
[10] Language
[11] FinalJudgment
[12] GUARD_EXP
[13] HEALER_EXP
[14] ATTACKER_EXP
[15] PlayedTime
[16] Vers
[17] GameVersion
[18] JobInfo
[19] JobInfo_GUARD
[20] JobInfo_HEALER
[21] JobInfo_ATTACKER
[22] CheckSaved
Optimzing IR
Decompiling...
`;

const regex = /\[All\/PlayerJoinedManager\/Collect\/CollectUI\/Image\/Scroll View\/Viewport\/Content\/ItemGroup\/(.*?)\] \(6 times\)\n-------------\[reads\]------------\n\| 0x00000928 (.*?) \(VRCSDK3PersistencePlayerData\.__HasKey__VRCSDKBaseVRCPlayerApi_SystemString__SystemBoolean\)\n\| 0x00000958 .*? \(VRCSDK3PersistencePlayerData\.__GetInt__VRCSDKBaseVRCPlayerApi_SystemString__SystemInt32\)\n-------------\[writes\]------------\n\| 0x00002CA4 usingCollection \(VRCSDK3PersistencePlayerData\.__SetInt__SystemString_SystemInt32__SystemVoid\)\n\| 0x00002CBC usingCollectionLevel \(VRCSDK3PersistencePlayerData\.__SetInt__SystemString_SystemInt32__SystemVoid\)/gm;

const matched = [...str.matchAll(regex)];

const f = [];
for(const m of matched) {
    f.push({
        name: '',
        object: m[1],
        persistenceName: m[2],
    });
}

fs.writeFileSync("out.json", JSON.stringify(f));


