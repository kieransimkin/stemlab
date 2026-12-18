[Setup]
AppId=uk.co.kieransimkin.stemlab.desktop
AppName=StemLab
AppVersion={#Version}
AppPublisher=Kieran Simkin
AppPublisherURL=https://kieransimkin.co.uk/danceflow/stemlab/
DefaultDirName={localappdata}\Programs\StemLab
PrivilegesRequired=lowest
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
OutputBaseFilename=StemLab-{#Version}-windows-x64-setup
Compression=lzma2/fast
SolidCompression=no
WizardStyle=modern
UninstallDisplayIcon={app}\python\pythonw.exe

[Files]
Source: "{#Payload}\*"; DestDir: "{app}"; Flags: recursesubdirs createallsubdirs ignoreversion

[Icons]
Name: "{userprograms}\StemLab"; Filename: "{app}\python\pythonw.exe"; Parameters: "-I ""{app}\bootstrap.py"""; WorkingDir: "{app}"
