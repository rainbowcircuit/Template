/* ==================================== JUCER_BINARY_RESOURCE ====================================

   This is an auto-generated file: Any edits you make may be overwritten!

*/

#include <cstring>

namespace TemplateUIData
{

//================== index.html ==================
static const unsigned char temp_binary_data_0[] =
"<!DOCTYPE html>\n"
"<html>\n"
"<head>\n"
"    <title>TemplatePlugin</title>\n"
"    <style>\n"
"        * { box-sizing: border-box; }\n"
"    </style>\n"
"    <!-- Only used when served unbundled (Debug dev server on localhost:4000).\n"
"         The Release build's esbuild bundle inlines lit/three directly, so this is ignored then. -->\n"
"    <script type=\"importmap\">\n"
"        {\n"
"            \"imports\": {\n"
"                \"lit\": \"https://esm.sh/lit@3.3.3\",\n"
"                \"three\": \"https://esm.sh/three@0.185.1\",\n"
"                \"three/addons/\": \"https://esm.sh/three@0.185.1/examples/jsm/\"\n"
"            }\n"
"        }\n"
"    </script>\n"
"    <script type=\"module\" src=\"./app.bundle.js\"></script>\n"
"</head>\n"
"    <body style=\"background-color: #1d1d1d\">\n"
"        <main-app></main-app>\n"
"    </body>\n"
"    <style>\n"
"        html,\n"
"        body {\n"
"            overflow: hidden;\n"
"            height: 100%;\n"
"            margin: 0;\n"
"            padding: 0;\n"
"        }\n"
"    </style>\n"
"</html>\n";

const char* index_html = (const char*) temp_binary_data_0;

}

#include "BinaryData.h"

namespace TemplateUIData
{

const char* getNamedResource (const char* resourceNameUTF8, int& numBytes);
const char* getNamedResource (const char* resourceNameUTF8, int& numBytes)
{
    unsigned int hash = 0;

    if (resourceNameUTF8 != nullptr)
        while (*resourceNameUTF8 != 0)
            hash = 31 * hash + (unsigned int) *resourceNameUTF8++;

    switch (hash)
    {
        case 0x2c834af8:  numBytes = 924; return index_html;
        case 0x307c5988:  numBytes = 574776; return app_bundle_js;
        default: break;
    }

    numBytes = 0;
    return nullptr;
}

const char* namedResourceList[] =
{
    "index_html",
    "app_bundle_js"
};

const char* originalFilenames[] =
{
    "index.html",
    "app.bundle.js"
};

const char* getNamedResourceOriginalFilename (const char* resourceNameUTF8);
const char* getNamedResourceOriginalFilename (const char* resourceNameUTF8)
{
    for (unsigned int i = 0; i < (sizeof (namedResourceList) / sizeof (namedResourceList[0])); ++i)
        if (strcmp (namedResourceList[i], resourceNameUTF8) == 0)
            return originalFilenames[i];

    return nullptr;
}

}
