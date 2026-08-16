+++
date = '{{ .Date }}'
draft = true
title = '{{ replace .File.ContentBaseName "-" " " | title }}'
# order = 10            # position in the documents menu (left sidebar)
# icon = 'page-icon'    # icons/partial name, static/img/ file, or an emoji
# id = 'uuid'           # stable unique id referenced by {{< ref-uuid "..." >}}
+++